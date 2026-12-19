import { NextResponse } from "next/server";
import { competitions } from "@/lib/providers/statsbomb";
export async function GET() {
  try { return NextResponse.json({ items: await competitions() }, { headers: { "Cache-Control": "s-maxage=86400, stale-while-revalidate" } }); }
  catch (e: any) { return NextResponse.json({ error: e.message }, { status: 502 }); }
}
