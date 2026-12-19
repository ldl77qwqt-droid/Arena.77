import { NextRequest, NextResponse } from "next/server";
import { eventsOf, summarize } from "@/lib/providers/statsbomb";
// Match analytics computed from StatsBomb event data (historical open data only)
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams, id = p.get("id") ?? "", h = p.get("h"), a = p.get("a");
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: "bad request" }, { status: 400 });
  try {
    const summary = summarize(await eventsOf(+id), h && a ? [h, a] : undefined);
    return NextResponse.json(summary, { headers: { "Cache-Control": "s-maxage=604800, stale-while-revalidate" } });
  } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 502 }); }
}
