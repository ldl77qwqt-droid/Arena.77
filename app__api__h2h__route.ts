import { NextRequest, NextResponse } from "next/server";
import { fd } from "@/lib/provider";
// Previous meetings between the two teams of a match (football-data.org head2head)
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("match") ?? "";
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: "bad request" }, { status: 400 });
  try {
    const j = await fd(`/matches/${id}/head2head?limit=5`, 3600);
    const a = j.aggregates ?? {};
    return NextResponse.json({
      total: a.numberOfMatches ?? 0,
      home: { name: a.homeTeam?.name ?? "", wins: a.homeTeam?.wins ?? 0 },
      away: { name: a.awayTeam?.name ?? "", wins: a.awayTeam?.wins ?? 0 },
      draws: a.homeTeam?.draws ?? 0,
      matches: (j.matches ?? []).map((m: any) => ({
        date: m.utcDate, league: m.competition?.name ?? "",
        home: m.homeTeam?.shortName || m.homeTeam?.name || "", away: m.awayTeam?.shortName || m.awayTeam?.name || "",
        score: [m.score?.fullTime?.home ?? null, m.score?.fullTime?.away ?? null] })),
    });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 502 });
  }
}
