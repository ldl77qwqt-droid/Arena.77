import { NextRequest, NextResponse } from "next/server";
import { api } from "@/lib/provider";
export async function GET(req:NextRequest){
  const p=req.nextUrl.searchParams, league=p.get("league"), season=p.get("season")??String(new Date().getFullYear()-(new Date().getMonth()<7?1:0));
  if(!league) return NextResponse.json({error:"league required"},{status:400});
  try{
    const rows=await api("football",`/standings?league=${league}&season=${season}`,900);
    const table=(rows[0]?.league?.standings?.[0]??[]).map((t:any)=>({rank:t.rank,team:t.team.name,logo:t.team.logo,pts:t.points,p:t.all.played,w:t.all.win,d:t.all.draw,l:t.all.lose,gf:t.all.goals.for,ga:t.all.goals.against,gd:t.goalsDiff,form:t.form}));
    return NextResponse.json({table,fetchedAt:new Date().toISOString()});
  }catch(e:any){ return NextResponse.json({error:e.message},{status:502}); }
}
