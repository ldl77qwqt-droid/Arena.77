"use client";
import { useEffect, useMemo, useState } from "react";
import { WinnersPanel, useJson, Loading, Fail } from "@/lib/panels";
import type { MatchSummary, PlayerStats, Capability } from "@/lib/providers/types";

const COLORS = ["#9B5CFF", "#C6A875"]; // home, away
type Props = { league: string; setLeague: (v: string) => void; ar: boolean; tn: (n: string) => string };

function Pitch({ children }: { children: React.ReactNode }) {
  return (<svg viewBox="-2 -2 124 84" className="h-auto w-full" role="img" aria-label="pitch">
    <g fill="none" stroke="rgba(255,255,255,.28)" strokeWidth=".4"><rect width="120" height="80" /><line x1="60" y1="0" x2="60" y2="80" /><circle cx="60" cy="40" r="9.15" />
      <rect y="18" width="18" height="44" /><rect x="102" y="18" width="18" height="44" /><rect y="30" width="6" height="20" /><rect x="114" y="30" width="6" height="20" /></g>{children}</svg>);
}

function Bar({ label, a, b, fmt = (v: number) => String(v) }: { label: string; a: number; b: number; fmt?: (v: number) => string }) {
  const tot = a + b || 1;
  return (<div className="py-2"><div className="flex justify-between text-sm tabular-nums"><b>{fmt(a)}</b><span className="opacity-70">{label}</span><b>{fmt(b)}</b></div>
    <div className="mt-1 flex h-1.5 gap-1" aria-hidden="true"><div className="flex justify-end" style={{ width: `${a / tot * 100}%`, minWidth: 2 }}><i className="block h-full w-full rounded-full" style={{ background: COLORS[0] }} /></div>
      <div style={{ width: `${b / tot * 100}%`, minWidth: 2 }}><i className="block h-full w-full rounded-full" style={{ background: COLORS[1] }} /></div></div></div>);
}

const Heat = ({ cells, color }: { cells: number[]; color: string }) => { const max = Math.max(1, ...cells);
  return <>{cells.map((v, i) => v ? <rect key={i} x={i % 12 * 10} y={Math.floor(i / 12) * 10} width="10" height="10" fill={color} opacity={Math.max(.08, v / max * .85)} /> : null)}</>; };

const POS: Record<string, [number, number]> = { "Goalkeeper": [6, 40], "Right Back": [24, 68], "Right Center Back": [22, 52], "Center Back": [22, 40], "Left Center Back": [22, 28], "Left Back": [24, 12],
  "Right Wing Back": [40, 72], "Left Wing Back": [40, 8], "Right Defensive Midfield": [42, 54], "Center Defensive Midfield": [42, 40], "Left Defensive Midfield": [42, 26],
  "Right Midfield": [58, 70], "Right Center Midfield": [58, 54], "Center Midfield": [58, 40], "Left Center Midfield": [58, 26], "Left Midfield": [58, 10],
  "Right Attacking Midfield": [76, 54], "Center Attacking Midfield": [76, 40], "Left Attacking Midfield": [76, 26], "Right Wing": [84, 70], "Left Wing": [84, 10],
  "Secondary Striker": [92, 40], "Right Center Forward": [98, 50], "Center Forward": [100, 40], "Left Center Forward": [98, 30] };

function PlayerCompare({ players, names, ar }: { players: PlayerStats[]; names: [string, string]; ar: boolean }) {
  const L = (a: string, e: string) => ar ? a : e, key = (p: PlayerStats) => `${p.t}|${p.name}`;
  const [ka, setKa] = useState(""), [kb, setKb] = useState("");
  const a = players.find(p => key(p) === ka) ?? null, b = players.find(p => key(p) === kb) ?? null;
  const acc = (p: PlayerStats) => p.passes ? Math.round(p.passesOk / p.passes * 100) : 0;
  const M: [string, string, (p: PlayerStats) => number][] = [["التسديدات", "Shots", p => p.shots], ["xG", "xG", p => p.xg], ["xA", "xA", p => p.xa], ["تمريرات مفتاحية", "Key passes", p => p.keyPasses],
    ["دقة التمرير %", "Pass accuracy %", acc], ["أفعال دفاعية", "Defensive actions", p => p.defensive]];
  const opts = (skip: string) => [0, 1].map(t => <optgroup key={t} label={names[t]}>{players.filter(p => p.t === t && key(p) !== skip).map(p => <option key={key(p)} value={key(p)}>{p.name}</option>)}</optgroup>);
  const ax = (i: number, r: number) => [50 + r * Math.cos((-90 + i * 60) * Math.PI / 180), 50 + r * Math.sin((-90 + i * 60) * Math.PI / 180)];
  const poly = (p: PlayerStats, q: PlayerStats) => M.map(([, , f], i) => { const m = Math.max(f(p), f(q), 1e-9), [x, y] = ax(i, 36 * f(p) / m); return `${x.toFixed(1)},${y.toFixed(1)}`; }).join(" ");
  return (<div className="grid gap-3">
    <div className="flex flex-wrap gap-2"><select value={ka} onChange={e => setKa(e.target.value)} aria-label={L("اللاعب الأول", "Player 1")} className="surface min-w-0 flex-1 bg-transparent px-3 text-sm"><option value="">{L("اللاعب الأول", "Player 1")}</option>{opts(kb)}</select>
      <select value={kb} onChange={e => setKb(e.target.value)} aria-label={L("اللاعب الثاني", "Player 2")} className="surface min-w-0 flex-1 bg-transparent px-3 text-sm"><option value="">{L("اللاعب الثاني", "Player 2")}</option>{opts(ka)}</select></div>
    {a && b ? <><svg viewBox="0 0 100 100" className="surface mx-auto h-auto w-full max-w-sm p-2" role="img" aria-label="radar">
        {[.25, .5, .75, 1].map(k => <polygon key={k} points={M.map((_, i) => ax(i, 36 * k).map(v => v.toFixed(1)).join(",")).join(" ")} fill="none" stroke="rgba(255,255,255,.14)" strokeWidth=".3" />)}
        {M.map(([x, y], i) => { const [px, py] = ax(i, 44); return <text key={i} x={px} y={py} fontSize="3.6" textAnchor="middle" fill="rgba(243,235,255,.75)">{ar ? x : y}</text>; })}
        <polygon points={poly(a, b)} fill={COLORS[a.t]} fillOpacity=".3" stroke={COLORS[a.t]} strokeWidth=".8" /><polygon points={poly(b, a)} fill={COLORS[b.t]} fillOpacity=".3" stroke={COLORS[b.t]} strokeWidth=".8" /></svg>
      <div className="surface divide-y divide-white/10 px-4"><div className="flex justify-between py-2 text-sm font-bold"><span style={{ color: COLORS[a.t] }}>{a.name}</span><span style={{ color: COLORS[b.t] }}>{b.name}</span></div>
        {M.map(([x, y, f]) => <Bar key={y} label={ar ? x : y} a={f(a)} b={f(b)} fmt={v => Number.isInteger(v) ? String(v) : v.toFixed(2)} />)}</div></>
      : <p className="text-sm opacity-70">{L("اختر لاعبين من هذه المباراة للمقارنة.", "Pick two players from this match to compare.")}</p>}
    <p className="text-xs opacity-70">{L("المقارنة داخل هذه المباراة فقط، من أحداث حقيقية.", "Comparison within this match only, from real events.")}</p></div>);
}

function MatchView({ id, home, away, ar, tn }: { id: number; home: string; away: string; ar: boolean; tn: (n: string) => string }) {
  const d = useJson<MatchSummary>(`/api/analytics/match?id=${id}&h=${encodeURIComponent(home)}&a=${encodeURIComponent(away)}`);
  const [view, setView] = useState<"stats" | "shots" | "momentum" | "heat" | "players" | "xi">("stats");
  const [who, setWho] = useState("team0");
  const L = (a: string, e: string) => ar ? a : e;
  useEffect(() => setWho("team0"), [id]);
  const s = d.data;
  const heat = useMemo(() => { if (!s) return null; if (who.startsWith("team")) { const t = +who.slice(4) as 0 | 1; return { cells: s.heat.team[t], color: COLORS[t] }; }
    const p = s.heat.players.find(x => `${x.t}|${x.name}` === who); return p ? { cells: p.cells, color: COLORS[p.t] } : null; }, [s, who]);
  if (d.loading) return <Loading />;
  if (d.bad || !s) return <Fail ar={ar} />;
  const [A, B] = s.teams, poss = A.passes + B.passes ? Math.round(A.passes / (A.passes + B.passes) * 100) : 0;
  const acc = (t: typeof A) => t.passes ? Math.round(t.passesOk / t.passes * 100) : 0;
  const VIEWS: [typeof view, string, string][] = [["stats", "الإحصاءات", "Stats"], ["shots", "خريطة التسديد", "Shot map"], ["momentum", "الزخم", "Momentum"], ["heat", "الخريطة الحرارية", "Heatmap"], ["players", "مقارنة اللاعبين", "Players"], ["xi", "التشكيلة", "Line-up"]];
  const maxB = Math.max(.1, ...s.momentum.flatMap(b => [b.h, b.a])), w = 100 / Math.max(1, s.momentum.length);
  return (<div className="mt-4">
    <div className="flex items-center justify-between gap-3 text-center"><b className="min-w-0 flex-1 break-words" style={{ color: COLORS[0] }}>{tn(A.name)}</b><span className="font-[Montserrat] text-3xl font-bold tabular-nums">{A.goals} - {B.goals}</span><b className="min-w-0 flex-1 break-words" style={{ color: COLORS[1] }}>{tn(B.name)}</b></div>
    <div className="mt-3 flex flex-wrap gap-2" role="tablist">{VIEWS.map(([k, a, e]) => <button key={k} role="tab" aria-selected={view === k} onClick={() => setView(k)} className={`px-3 text-sm ${view === k ? "chip-on" : "surface"}`}>{L(a, e)}</button>)}</div>
    <div className="mt-3">
      {view === "stats" && <><div className="surface divide-y divide-white/10 px-4">
        <Bar label="xG" a={A.xg} b={B.xg} fmt={v => v.toFixed(2)} /><Bar label="xA" a={A.xa} b={B.xa} fmt={v => v.toFixed(2)} />
        <Bar label={L("xGA (الأهداف المتوقعة ضده)", "xGA (expected goals against)")} a={B.xg} b={A.xg} fmt={v => v.toFixed(2)} />
        <Bar label={L("التسديدات", "Shots")} a={A.shots} b={B.shots} /><Bar label={L("على المرمى", "On target")} a={A.onTarget} b={B.onTarget} />
        <Bar label={L("فرص كبيرة (xG ≥ 0.3)", "Big chances (xG ≥ 0.3)")} a={A.bigChances} b={B.bigChances} />
        <Bar label={L("التمريرات", "Passes")} a={A.passes} b={B.passes} /><Bar label={L("دقة التمرير %", "Pass accuracy %")} a={acc(A)} b={acc(B)} />
        <Bar label={L("تمريرات مفتاحية", "Key passes")} a={A.keyPasses} b={B.keyPasses} /><Bar label={L("أفعال دفاعية", "Defensive actions")} a={A.defensive} b={B.defensive} />
        <Bar label={L("الاستحواذ % (تقدير من التمريرات)", "Possession % (estimated from passes)")} a={poss} b={100 - poss} />
        <div className="flex justify-between gap-3 py-2 text-sm opacity-60"><span>{L("الهجمات الخطرة", "Dangerous attacks")}</span><span>{L("غير متوفر في المصدر", "Not in the source")}</span></div></div>
        <p className="mt-2 text-xs opacity-70">{L("xG وxA وطبيعة التسديد من المصدر. الفرص الكبيرة والأفعال الدفاعية والاستحواذ محسوبة من الأحداث بتعريف مبسّط.", "xG, xA and shot data come from the source. Big chances, defensive actions and possession are counted from events with a simple definition.")}</p></>}
      {view === "shots" && <><Pitch>{s.shots.map((x, i) => { const px = x.t ? 120 - x.x : x.x, py = x.t ? 80 - x.y : x.y, goal = x.o === "Goal";
        return <circle key={i} cx={px} cy={py} r={1 + x.xg * 6} fill={goal ? COLORS[x.t] : "none"} fillOpacity=".85" stroke={COLORS[x.t]} strokeWidth=".6"><title>{`${x.p} · ${x.m}' · xG ${x.xg.toFixed(2)} · ${x.o}`}</title></circle>; })}</Pitch>
        <p className="mt-2 text-xs opacity-70">{L("الدائرة المليئة = هدف، وحجمها = قيمة xG. الفريق الأول يهاجم يميناً.", "Filled = goal, size = xG. The first team attacks to the right.")}</p></>}
      {view === "momentum" && <><svg viewBox="0 0 100 44" className="surface h-auto w-full p-2" role="img" aria-label="momentum"><line x1="0" y1="22" x2="100" y2="22" stroke="rgba(255,255,255,.3)" strokeWidth=".3" />
        {s.momentum.map((b, i) => <g key={i}><rect x={i * w + .3} y={22 - b.h / maxB * 20} width={w - .6} height={b.h / maxB * 20} fill={COLORS[0]} /><rect x={i * w + .3} y="22" width={w - .6} height={b.a / maxB * 20} fill={COLORS[1]} /></g>)}</svg>
        <p className="mt-2 text-xs opacity-70">{L("مجموع xG لكل 5 دقائق من التسديدات الفعلية (أعلى = الفريق الأول، أسفل = الثاني). هذا حساب من الأحداث وليس مؤشر زخم رسمي.", "xG per 5 minutes from real shots (up = first team, down = second). Derived from events, not an official momentum metric.")}</p></>}
      {view === "heat" && <><select value={who} onChange={e => setWho(e.target.value)} aria-label={L("اللاعب", "Player")} className="surface mb-2 w-full bg-transparent px-3 text-sm">
          {[0, 1].map(t => <optgroup key={t} label={tn(s.teams[t].name)}><option value={`team${t}`}>{L("الفريق كله", "Whole team")}</option>{s.heat.players.filter(p => p.t === t).map(p => <option key={p.name} value={`${t}|${p.name}`}>{p.name}</option>)}</optgroup>)}</select>
        <Pitch>{heat && <Heat cells={heat.cells} color={heat.color} />}</Pitch>
        <p className="mt-2 text-xs opacity-70">{L("مواقع الأحداث المسجلة (لمسات وتمريرات وتسديدات…) وليس تتبعاً كاملاً للحركة.", "Locations of recorded events (touches, passes, shots…), not full movement tracking.")}</p></>}
      {view === "players" && <PlayerCompare players={s.players} names={[tn(A.name), tn(B.name)]} ar={ar} />}
      {view === "xi" && <div className="grid gap-4">{[0, 1].map(t => { const x = s.xi[t]; return (<div key={t}><h3 className="text-sm font-bold" style={{ color: COLORS[t] }}>{tn(s.teams[t].name)}{x?.formation && ` · ${x.formation}`}</h3>
        {x ? <><Pitch>{x.players.map(p => { const c = POS[p.position]; return c ? <g key={p.name}><circle cx={c[0]} cy={c[1]} r="3.4" fill={COLORS[t]} /><text x={c[0]} y={c[1] + 1.2} textAnchor="middle" fontSize="3.4" fill="#000" fontWeight="700">{p.number ?? ""}</text></g> : null; })}</Pitch>
          <ul className="mt-2 grid grid-cols-2 gap-x-3 text-xs">{x.players.map(p => <li key={p.name}><span className="inline-block w-6 tabular-nums opacity-60">{p.number ?? "–"}</span>{p.name}</li>)}</ul></> : <p className="text-sm opacity-70">{L("التشكيلة غير متوفرة.", "Line-up unavailable.")}</p>}</div>); })}
        <p className="text-xs opacity-70">{L("التشكيل المكتوب هو الرسمي من المصدر. مواقع النقاط على الملعب تقريبية حسب اسم المركز.", "The formation is the official one from the source. Dot positions are approximate, by position name.")}</p></div>}
    </div>
    {s.timeline.length > 0 && <><h3 className="mt-6 text-sm font-bold">{L("أحداث المباراة", "Timeline")}</h3>
      <ul className="surface mt-2 divide-y divide-white/10 text-sm">{s.timeline.map((e, i) => <li key={i} className="flex gap-3 p-3"><span className="w-10 shrink-0 tabular-nums opacity-60">{e.m}&apos;</span>
        <span className="min-w-0 break-words" style={{ color: COLORS[e.t] }}>{e.k === "goal" ? L("هدف", "Goal") : e.k === "yellow" ? L("بطاقة صفراء", "Yellow card") : e.k === "red" ? L("بطاقة حمراء", "Red card") : L("تبديل", "Sub")}</span>
        <span className="min-w-0 flex-1 break-words">{e.p}{e.q && <span className="opacity-60"> ← {e.q}</span>}</span></li>)}</ul></>}
  </div>);
}

function Analytics({ ar, tn }: { ar: boolean; tn: (n: string) => string }) {
  const L = (a: string, e: string) => ar ? a : e;
  const comps = useJson<{ items: { cid: number; sid: number; name: string; country: string; season: string; gender: string }[] }>("/api/analytics/competitions");
  const [cid, setCid] = useState(""), [sid, setSid] = useState(""), [pick, setPick] = useState<{ id: number; home: string; away: string } | null>(null);
  const names = useMemo(() => { const m = new Map<string, string>(); comps.data?.items.forEach(c => m.set(String(c.cid), `${c.name}${c.gender === "female" ? " (W)" : ""}`)); return [...m]; }, [comps.data]);
  const seasons = useMemo(() => comps.data?.items.filter(c => String(c.cid) === cid) ?? [], [comps.data, cid]);
  const ms = useJson<{ items: { id: number; date: string; home: string; away: string; hs: number; as: number; stage: string }[] }>(cid && sid ? `/api/analytics/matches?c=${cid}&s=${sid}` : null);
  useEffect(() => { setSid(""); setPick(null); }, [cid]);
  useEffect(() => setPick(null), [sid]);
  return (<section className="mt-4">
    <p className="text-xs opacity-70">{L("بيانات تحليلية حقيقية لمباريات تاريخية مختارة (ليست مباشرة). المصدر: ", "Real analytics for selected past matches (not live). Source: ")}<a className="underline" href="https://statsbomb.com" target="_blank" rel="noopener noreferrer">StatsBomb Open Data</a></p>
    {comps.loading ? <Loading /> : comps.bad ? <Fail ar={ar} /> : <div className="mt-3 flex flex-wrap gap-2">
      <select value={cid} onChange={e => setCid(e.target.value)} aria-label={L("البطولة", "Competition")} className="surface min-w-0 flex-1 bg-transparent px-3 text-sm"><option value="">{L("اختر بطولة", "Choose competition")}</option>{names.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select>
      <select value={sid} onChange={e => setSid(e.target.value)} disabled={!cid} aria-label={L("الموسم", "Season")} className="surface bg-transparent px-3 text-sm"><option value="">{L("الموسم", "Season")}</option>{seasons.map(c => <option key={c.sid} value={c.sid}>{c.season}</option>)}</select></div>}
    {ms.loading && cid && sid && <Loading />}
    {ms.bad && <Fail ar={ar} />}
    {ms.data && !pick && <ul className="surface mt-3 divide-y divide-white/10 text-sm">{ms.data.items.map(m => <li key={m.id}><button onClick={() => setPick({ id: m.id, home: m.home, away: m.away })} className="flex w-full items-center gap-2 p-3 text-start">
      <span className="w-20 shrink-0 text-xs tabular-nums opacity-60">{m.date}</span><span className="min-w-0 flex-1 break-words">{tn(m.home)} {m.hs} - {m.as} {tn(m.away)}</span></button></li>)}</ul>}
    {pick && <><button onClick={() => setPick(null)} className="surface mt-3 px-3 text-sm">{L("← كل المباريات", "← All matches")}</button><MatchView id={pick.id} home={pick.home} away={pick.away} ar={ar} tn={tn} /></>}
  </section>);
}

export function CompetitionsHub({ initial, ...p }: Props & { initial?: "winners" | "analytics" }) {
  const [v, setV] = useState<"winners" | "analytics">(initial ?? "winners");
  return (<section className="mt-6"><div className="flex flex-wrap gap-2" role="tablist">
    {([["winners", "الفائزون", "Winners"], ["analytics", "التحليلات المتقدمة", "Advanced analytics"]] as const).map(([k, a, e]) => <button key={k} role="tab" aria-selected={v === k} onClick={() => setV(k)} className={`px-4 text-sm ${v === k ? "chip-on" : "surface"}`}>{p.ar ? a : e}</button>)}</div>
    {v === "winners" ? <WinnersPanel {...p} /> : <Analytics ar={p.ar} tn={p.tn} />}</section>);
}

export function SourcesPanel({ ar }: { ar: boolean }) {
  const c = useJson<{ providers: Capability[] }>("/api/capabilities");
  return (<div className="mt-4"><h3 className="text-sm font-bold">{ar ? "مصادر البيانات" : "Data sources"}</h3>
    {c.loading ? <Loading /> : c.bad || !c.data ? null : <ul className="surface mt-2 divide-y divide-white/10 text-xs">{c.data.providers.map(p => <li key={p.id} className="p-3"><div className="flex items-center justify-between gap-2"><b>{p.name}</b>
      <span className={p.enabled ? "text-emerald-300" : "opacity-60"}>{p.enabled ? (ar ? "مفعّل" : "Active") : (ar ? "غير مفعّل" : "Inactive")}</span></div><p className="mt-1 opacity-70">{p.limits}</p>{p.note && <p className="mt-1 opacity-60">{p.note}</p>}</li>)}</ul>}
  </div>);
}
