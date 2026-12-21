import { NextRequest, NextResponse } from "next/server";
import { fd } from "@/lib/provider";
// Past winners of a competition from 1990 onwards, newest first (only what the provider returns)
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("league") ?? "PL";
  if (!/^[A-Z0-9]{2,4}$/.test(code)) return NextResponse.json({ error: "bad league" }, { status: 400 });
  try {
    const j = await fd(`/competitions/${code}`, 86400);
    const winners = (j.seasons ?? []).filter((s: any) => s.winner && Number(String(s.startDate).slice(0, 4)) >= 1990).map((s: any) => {
      const a = String(s.startDate).slice(0, 4), b = String(s.endDate).slice(0, 4);
      return { year: Number(a), season: a === b ? a : `${a}/${b.slice(2)}`, name: s.winner.shortName || s.winner.name, crest: s.winner.crest };
    }).sort((x: any, y: any) => y.year - x.year);
    return NextResponse.json({ competition: { name: j.name, emblem: j.emblem ?? null, type: j.type ?? null }, winners });
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 502 }); }
}
