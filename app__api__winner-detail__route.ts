import { NextRequest, NextResponse } from "next/server";
import { fd } from "@/lib/provider";
const KNOCKOUT = new Set(["CL", "WC", "EC"]);
// Runner-up and final of one season. Cup finals come from the FINAL match, leagues from the table (2nd place).
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams, code = p.get("league") ?? "", year = p.get("year") ?? "";
  if (!/^[A-Z0-9]{2,4}$/.test(code) || !/^\d{4}$/.test(year)) return NextResponse.json({ error: "bad request" }, { status: 400 });
  try {
    if (KNOCKOUT.has(code)) {
      const m = ((await fd(`/competitions/${code}/matches?season=${year}&stage=FINAL`, 86400)).matches ?? [])[0];
      if (!m) return NextResponse.json({ final: null, runnerUp: null });
      const w = m.score?.winner, loser = w === "HOME_TEAM" ? m.awayTeam : w === "AWAY_TEAM" ? m.homeTeam : null;
      return NextResponse.json({
        runnerUp: loser ? { name: loser.shortName || loser.name, crest: loser.crest } : null,
        final: { date: m.utcDate, home: m.homeTeam?.shortName || m.homeTeam?.name, away: m.awayTeam?.shortName || m.awayTeam?.name,
          score: [m.score?.fullTime?.home ?? null, m.score?.fullTime?.away ?? null],
          pens: m.score?.penalties?.home != null ? [m.score.penalties.home, m.score.penalties.away] : null },
      });
    }
    const st = ((await fd(`/competitions/${code}/standings?season=${year}`, 86400)).standings ?? []);
    const t = (st.find((s: any) => s.type === "TOTAL") ?? st[0])?.table ?? [];
    const second = t[1];
    return NextResponse.json({ final: null, runnerUp: second ? { name: second.team.shortName || second.team.name, crest: second.team.crest, points: second.points } : null,
      champion: t[0] ? { points: t[0].points } : null });
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 502 }); }
}
