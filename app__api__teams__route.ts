import { NextRequest, NextResponse } from "next/server";
import { fd } from "@/lib/provider";
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("league") ?? "PL";
  if (!/^[A-Z0-9]{2,4}$/.test(code)) return NextResponse.json({ error: "bad league" }, { status: 400 });
  try {
    const j = await fd(`/competitions/${code}/teams`, 86400);
    return NextResponse.json({ teams: (j.teams ?? []).map((t: any) => ({ id: t.id, name: t.shortName || t.name, crest: t.crest, venue: t.venue ?? null })) });
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 502 }); }
}
