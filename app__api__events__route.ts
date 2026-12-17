import { NextRequest, NextResponse } from "next/server";
import { api } from "@/lib/provider";

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("fixture") ?? "";
  if (!/^\d+$/.test(id)) return NextResponse.json({ error: "bad request" }, { status: 400 });
  try {
    const rows = await api("football", `/fixtures/events?fixture=${id}`, 60);
    return NextResponse.json({ events: rows.map(e => ({
      min: `${e.time.elapsed}${e.time.extra ? "+" + e.time.extra : ""}'`,
      type: e.type as string, detail: e.detail as string,
      player: e.player?.name ?? "", team: e.team?.name ?? "" })) });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 502 });
  }
}
