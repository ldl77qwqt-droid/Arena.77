import { NextRequest, NextResponse } from "next/server";
import { matchesOf } from "@/lib/providers/statsbomb";
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams, c = p.get("c") ?? "", s = p.get("s") ?? "";
  if (!/^\d+$/.test(c) || !/^\d+$/.test(s)) return NextResponse.json({ error: "bad request" }, { status: 400 });
  try { return NextResponse.json({ items: await matchesOf(+c, +s) }, { headers: { "Cache-Control": "s-maxage=86400, stale-while-revalidate" } }); }
  catch (e: any) { return NextResponse.json({ error: e.message }, { status: 502 }); }
}
