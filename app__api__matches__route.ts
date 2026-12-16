import { NextRequest, NextResponse } from "next/server";
import { api, normalize, Sport, TZ } from "@/lib/provider";
import { rangeDates } from "@/lib/time";

export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const sport = p.get("sport") ?? "football", range = p.get("range") ?? "today";
  if ((sport !== "football" && sport !== "basketball") || !["live","today","tomorrow","week"].includes(range))
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  const s = sport as Sport, ttl = range === "live" ? 15 : 300;
  const path = s === "football" ? "/fixtures" : "/games";
  const tz = `timezone=${encodeURIComponent(TZ)}`;
  try {
    // Football has a live filter. Basketball: take yesterday + today and keep live games.
    const queries = s === "football" && range === "live" ? ["live=all"] : rangeDates(range).map(d => `date=${d}`);
    const rows = (await Promise.all(queries.map(q => api(s, `${path}?${q}&${tz}`, ttl)))).flat();
    let matches = rows.map(x => normalize(s, x));
    if (range === "live") matches = matches.filter(m => m.status === "LIVE");
    matches.sort((a, b) => a.date.localeCompare(b.date));
    return NextResponse.json({ matches, fetchedAt: new Date().toISOString(), delayedSeconds: ttl });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 502 });
  }
}
