import type { MatchSummary, Shot, TimelineItem, TeamStats, PlayerStats, XI } from "./types";
// StatsBomb Open Data adapter: public JSON files on GitHub. Credit to StatsBomb is required when published.
const BASE = "https://raw.githubusercontent.com/statsbomb/open-data/master/data";

async function sb(path: string, opts: RequestInit & { next?: { revalidate: number } }) {
  const r = await fetch(`${BASE}/${path}`, opts);
  if (!r.ok) throw new Error(r.status === 404 ? "Not in the open data" : "StatsBomb HTTP " + r.status);
  return r.json();
}
export const competitions = async () => (await sb("competitions.json", { next: { revalidate: 86400 } }) as any[])
  .map(c => ({ cid: c.competition_id, sid: c.season_id, name: c.competition_name, country: c.country_name, season: c.season_name, gender: c.competition_gender }));
export const matchesOf = async (c: number, s: number) => (await sb(`matches/${c}/${s}.json`, { next: { revalidate: 86400 } }) as any[])
  .map(m => ({ id: m.match_id, date: m.match_date, home: m.home_team.home_team_name, away: m.away_team.away_team_name, hs: m.home_score, as: m.away_score, stage: m.competition_stage?.name ?? "" }))
  .sort((a, b) => a.date.localeCompare(b.date));
export const eventsOf = (id: number) => sb(`events/${id}.json`, { cache: "no-store" }) as Promise<any[]>;

const ON_TARGET = new Set(["Goal", "Saved", "Saved to Post"]);
const DEFENSIVE = new Set(["Interception", "Clearance", "Block", "Ball Recovery"]);
const grid = () => new Array(96).fill(0);
const cell = (l: number[]) => Math.min(7, Math.max(0, Math.floor(l[1] / 10))) * 12 + Math.min(11, Math.max(0, Math.floor(l[0] / 10)));

// Everything below is read or counted from the real event list. Nothing is invented.
export function summarize(events: any[], order?: [string, string]): MatchSummary {
  const xiEvents = events.filter(e => e.type.name === "Starting XI");
  let names = xiEvents.map(e => e.team.name as string);
  if (order && names.includes(order[0]) && names.includes(order[1])) names = [order[0], order[1]];
  if (names.length < 2) names = [...new Set(events.map(e => e.team?.name).filter(Boolean))].slice(0, 2) as string[];
  const idx = (n: string): 0 | 1 | -1 => n === names[0] ? 0 : n === names[1] ? 1 : -1;
  const T = (n: string): TeamStats => ({ name: n, goals: 0, shots: 0, onTarget: 0, xg: 0, xa: 0, bigChances: 0, passes: 0, passesOk: 0, keyPasses: 0, defensive: 0 });
  const teams: [TeamStats, TeamStats] = [T(names[0] ?? ""), T(names[1] ?? "")];
  const shots: Shot[] = [], timeline: TimelineItem[] = [];
  const passById = new Map<string, any>(); for (const e of events) if (e.type.name === "Pass") passById.set(e.id, e);
  const pstats = new Map<string, PlayerStats>();
  const ps = (name: string, t: 0 | 1) => { const k = `${t}|${name}`; let p = pstats.get(k); if (!p) pstats.set(k, p = { name, t, shots: 0, xg: 0, xa: 0, keyPasses: 0, passes: 0, passesOk: 0, defensive: 0 }); return p; };
  const bins: { from: number; h: number; a: number }[] = [];
  const teamHeat: [number[], number[]] = [grid(), grid()], players = new Map<string, { name: string; t: 0 | 1; cells: number[] }>();
  let minutes = 90;
  const bin = (m: number) => { const i = Math.floor(m / 5); while (bins.length <= i) bins.push({ from: bins.length * 5, h: 0, a: 0 }); return bins[i]; };
  for (const e of events) {
    const t = idx(e.team?.name ?? ""); if (t === -1 || e.period > 4) continue;
    minutes = Math.max(minutes, e.minute);
    if (e.location && e.player) {
      const c = cell(e.location); teamHeat[t][c]++;
      const k = `${t}|${e.player.name}`; let p = players.get(k); if (!p) players.set(k, p = { name: e.player.name, t, cells: grid() }); p.cells[c]++;
    }
    const n = e.type.name;
    if (n === "Shot") {
      const xg = e.shot?.statsbomb_xg ?? 0, o = e.shot?.outcome?.name ?? "";
      teams[t].shots++; teams[t].xg += xg; if (ON_TARGET.has(o)) teams[t].onTarget++; if (xg >= 0.3) teams[t].bigChances++;
      if (e.player) { const p = ps(e.player.name, t); p.shots++; p.xg += xg; }
      const kp = e.shot?.key_pass_id && passById.get(e.shot.key_pass_id); if (kp?.player) { teams[t].xa += xg; ps(kp.player.name, t).xa += xg; }
      shots.push({ t, x: e.location?.[0] ?? 0, y: e.location?.[1] ?? 0, xg, o, m: e.minute, p: e.player?.name ?? "" });
      const b = bin(e.minute); if (t === 0) b.h += xg; else b.a += xg;
      if (o === "Goal") { teams[t].goals++; timeline.push({ m: e.minute, t, k: "goal", p: e.player?.name ?? "" }); }
    } else if (n === "Own Goal For") { teams[t].goals++; timeline.push({ m: e.minute, t, k: "goal", p: "OG" }); }
    else if (n === "Pass") { const ok = !e.pass?.outcome, key = !!(e.pass?.shot_assist || e.pass?.goal_assist);
      teams[t].passes++; if (ok) teams[t].passesOk++; if (key) teams[t].keyPasses++;
      if (e.player) { const p = ps(e.player.name, t); p.passes++; if (ok) p.passesOk++; if (key) p.keyPasses++; } }
    else if (DEFENSIVE.has(n) || (n === "Duel" && e.duel?.type?.name === "Tackle")) { teams[t].defensive++; if (e.player) ps(e.player.name, t).defensive++; }
    else if (n === "Substitution") timeline.push({ m: e.minute, t, k: "sub", p: e.substitution?.replacement?.name ?? "", q: e.player?.name });
    const card = e.foul_committed?.card?.name ?? e.bad_behaviour?.card?.name;
    if (card) timeline.push({ m: e.minute, t, k: /yellow/i.test(card) && !/second/i.test(card) ? "yellow" : "red", p: e.player?.name ?? "" });
  }
  const xi = (i: number): XI | null => { const e = xiEvents.find(x => x.team.name === names[i]); if (!e?.tactics) return null;
    const f = String(e.tactics.formation ?? ""); return { formation: f ? f.split("").join("-") : null,
      players: (e.tactics.lineup ?? []).map((p: any) => ({ name: p.player.name, number: p.jersey_number ?? null, position: p.position?.name ?? "" })) }; };
  const r2 = (v: number) => Math.round(v * 100) / 100;
  teams.forEach(x => { x.xg = r2(x.xg); x.xa = r2(x.xa); });
  bins.forEach(b => { b.h = Math.round(b.h * 100) / 100; b.a = Math.round(b.a * 100) / 100; });
  return { teams, players: [...pstats.values()].map(p => ({ ...p, xg: r2(p.xg), xa: r2(p.xa) })).sort((a, b) => a.t - b.t || a.name.localeCompare(b.name)), shots, timeline: timeline.sort((a, b) => a.m - b.m), momentum: bins, minutes,
    heat: { team: teamHeat, players: [...players.values()].filter(p => p.cells.reduce((s, v) => s + v, 0) >= 8) }, xi: [xi(0), xi(1)] };
}
