import { NextRequest, NextResponse } from "next/server";
import { fd } from "@/lib/provider";
// Stadium, referee and line-ups of one match (fields the plan does not include come back empty)
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id") ?? "";
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: "bad request" }, { status: 400 });
  try {
    const j = await fd(`/matches/${id}`, 300);
    const side = (t: any) => ({
      name: t?.shortName || t?.name || "", formation: t?.formation ?? null, coach: t?.coach?.name ?? null,
      lineup: (t?.lineup ?? []).map((p: any) => ({ name: p.name, number: p.shirtNumber ?? null, position: p.position ?? null })),
      bench: (t?.bench ?? []).map((p: any) => ({ name: p.name, number: p.shirtNumber ?? null })),
    });
    return NextResponse.json({
      venue: j.venue ?? null, attendance: j.attendance ?? null,
      referees: (j.referees ?? []).map((r: any) => ({ name: r.name, type: r.type, nationality: r.nationality })),
      home: side(j.homeTeam), away: side(j.awayTeam),
    });
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 502 }); }
}
