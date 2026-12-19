import { NextResponse } from "next/server";
import { capabilities } from "@/lib/providers/registry";
export async function GET() { return NextResponse.json({ providers: capabilities() }); }
