import { NextResponse } from "next/server";
// Match events (goals, cards, VAR) are not part of the free football-data.org plan.
export async function GET() { return NextResponse.json({ events: [] }); }
