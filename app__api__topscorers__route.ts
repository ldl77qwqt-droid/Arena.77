import { NextRequest, NextResponse } from "next/server";
import { fd } from "@/lib/provider";
export async function GET(req:NextRequest){
  const code=req.nextUrl.searchParams.get("league")??"PL";
  if(!/^[A-Z0-9]{2,4}$/.test(code)) return NextResponse.json({error:"bad league"},{status:400});
  try{
    const j=await fd(`/competitions/${code}/scorers?limit=10`,900);
    return NextResponse.json({players:(j.scorers??[]).map((r:any)=>({name:r.player.name,team:r.team.shortName||r.team.name,goals:r.goals,assists:r.assists})),fetchedAt:new Date().toISOString()});
  }catch(e:any){ return NextResponse.json({players:[],error:e.message}); }
}
