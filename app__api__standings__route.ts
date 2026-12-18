import { NextRequest, NextResponse } from "next/server";
import { fd } from "@/lib/provider";
export async function GET(req:NextRequest){
  const code=req.nextUrl.searchParams.get("league")??"PL";
  if(!/^[A-Z0-9]{2,4}$/.test(code)) return NextResponse.json({error:"bad league"},{status:400});
  try{
    const j=await fd(`/competitions/${code}/standings`,900);
    const st=(j.standings??[]).find((s:any)=>s.type==="TOTAL")??j.standings?.[0];
    const table=(st?.table??[]).map((t:any)=>({rank:t.position,team:t.team.shortName||t.team.name,logo:t.team.crest,pts:t.points,p:t.playedGames,w:t.won,d:t.draw,l:t.lost,gf:t.goalsFor,ga:t.goalsAgainst,gd:t.goalDifference,form:t.form}));
    return NextResponse.json({table,fetchedAt:new Date().toISOString()});
  }catch(e:any){ return NextResponse.json({error:e.message},{status:502}); }
}
