import { NextRequest, NextResponse } from "next/server";
import { fd } from "@/lib/provider";
// One club: stadium, coach and the squad with shirt numbers (when the plan provides them)
export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id") ?? "";
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: "bad request" }, { status: 400 });
  try {
    const j = await fd(`/teams/${id}`, 21600);
    return NextResponse.json({
      name: j.shortName || j.name, crest: j.crest, venue: j.venue ?? null, founded: j.founded ?? null,
      coach: j.coach?.name ?? null,
      squad: (j.squad ?? []).map((p: any) => ({ name: p.name, position: p.position ?? "", dob: p.dateOfBirth ?? null, nationality: p.nationality ?? "", number: p.shirtNumber ?? null })),
    });
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 502 }); }
}
