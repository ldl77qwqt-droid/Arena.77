import { NextRequest, NextResponse } from "next/server";
import { fd, normalize, TZ } from "@/lib/provider";
import { rangeDates, dayStr, addDays } from "@/lib/time";

export async function GET(req: NextRequest) {
  const range = req.nextUrl.searchParams.get("range") ?? "today";
  if (!["live","today","tomorrow","week"].includes(range))
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  const ttl = range === "live" ? 30 : 120;
  try {
    // One request: the days we want, plus one day each side (the provider uses UTC dates)
    const days = rangeDates(range);
    const from = dayStr(new Date(new Date(days[0] + "T12:00:00Z").getTime() - 864e5));
    const to = dayStr(new Date(new Date(days[days.length - 1] + "T12:00:00Z").getTime() + 864e5));
    const j = await fd(`/matches?dateFrom=${from}&dateTo=${to}`, ttl);
    let matches = (j.matches ?? []).map(normalize)
      .filter((m: any) => days.includes(new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date(m.date))));
    if (range === "live") matches = matches.filter((m: any) => m.status === "LIVE");
    matches.sort((a: any, b: any) => a.date.localeCompare(b.date));
    return NextResponse.json({ matches, fetchedAt: new Date().toISOString(), delayedSeconds: ttl });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 502 });
  }
}
