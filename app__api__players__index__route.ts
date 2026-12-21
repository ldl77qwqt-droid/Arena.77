import { NextRequest, NextResponse } from "next/server";
import { fd } from "@/lib/provider";
// Search index built from the real squads of one competition (cached for a day)
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("league") ?? "PL";
  if (!/^[A-Z0-9]{2,4}$/.test(code)) return NextResponse.json({ error: "bad league" }, { status: 400 });
  try {
    const j = await fd(`/competitions/${code}/teams`, 86400);
    const players = (j.teams ?? []).flatMap((t: any) => (t.squad ?? []).map((p: any) => ({
      id: p.id, n: p.name, t: t.shortName || t.name, c: t.crest, nat: p.nationality ?? "", pos: p.position ?? "", num: p.shirtNumber ?? null, dob: p.dateOfBirth ?? null })));
    return NextResponse.json({ players }, { headers: { "Cache-Control": "s-maxage=86400, stale-while-revalidate" } });
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 502 }); }
}
