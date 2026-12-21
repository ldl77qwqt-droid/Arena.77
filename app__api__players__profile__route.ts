import { NextRequest, NextResponse } from "next/server";
import { fd } from "@/lib/provider";
// One player. Anything the plan does not include comes back as null, never as a guess.
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id") ?? "";
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: "bad request" }, { status: 400 });
  try {
    const p = await fd(`/persons/${id}`, 86400);
    let stats: any = null;
    try {
      const m = await fd(`/persons/${id}/matches?limit=100`, 3600), a = m.aggregations;
      if (a) stats = { matches: a.matchesOnPitch ?? null, starts: a.startingXI ?? null, minutes: a.minutesPlayed ?? null, goals: a.goals ?? null, assists: a.assists ?? null,
        yellow: a.yellowCards ?? null, red: a.redCards ?? null, from: m.resultSet?.first ?? null, to: m.resultSet?.last ?? null };
    } catch { /* not in this plan */ }
    const c = p.currentTeam;
    return NextResponse.json({ id: p.id, name: p.name, dob: p.dateOfBirth ?? null, nationality: p.nationality ?? null, position: p.position ?? null, number: p.shirtNumber ?? null,
      club: c ? { name: c.shortName || c.name, crest: c.crest, until: c.contract?.until ?? null } : null, stats });
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 502 }); }
}
