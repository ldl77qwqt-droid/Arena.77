import { NextRequest, NextResponse } from "next/server";
import { api } from "@/lib/provider";
export async function GET(req:NextRequest){
  const p=req.nextUrl.searchParams, league=p.get("league"), season=p.get("season")??String(new Date().getFullYear()-(new Date().getMonth()<7?1:0));
  if(!league) return NextResponse.json({error:"league required"},{status:400});
  try{
    const rows=await api("football",`/players/topscorers?league=${league}&season=${season}`,900);
    return NextResponse.json({players:rows.map((r:any)=>({name:r.player.name,photo:r.player.photo,team:r.statistics[0].team.name,goals:r.statistics[0].goals.total,assists:r.statistics[0].goals.assists})),fetchedAt:new Date().toISOString()});
  }catch(e:any){ return NextResponse.json({error:e.message},{status:502}); }
}
