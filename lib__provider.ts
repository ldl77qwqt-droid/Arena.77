// Server-only data layer: football-data.org (free plan: 12 competitions, 10 requests/min, delayed scores).
export const TZ = "Asia/Baghdad";
export type Sport = "football";
export type Status = "LIVE"|"UPCOMING"|"FINISHED"|"POSTPONED";
export interface Match { id:number; sport:Sport; status:Status; clock:string|null; date:string; league:string; leagueLogo:string;
  home:{name:string;logo:string}; away:{name:string;logo:string}; score:[number|null,number|null]; venue:string|null }

export async function fd(path:string, revalidate:number){
  const key = process.env.FOOTBALL_DATA_KEY;
  if(!key) throw new Error("FOOTBALL_DATA_KEY is not set");
  const r = await fetch("https://api.football-data.org/v4"+path,{headers:{"X-Auth-Token":key},next:{revalidate}});
  if(r.status===429) throw new Error("Rate limit reached, try again in a minute");
  if(r.status===403) throw new Error("Not included in the free plan");
  if(!r.ok) throw new Error("Provider HTTP "+r.status);
  return r.json();
}
const LIVE=["IN_PLAY","PAUSED","EXTRA_TIME","PENALTY_SHOOTOUT"], DONE=["FINISHED","AWARDED"], OFF=["POSTPONED","CANCELLED","SUSPENDED"];
export function normalize(x:any):Match{
  const s:string=x.status;
  return {id:x.id,sport:"football",status:LIVE.includes(s)?"LIVE":DONE.includes(s)?"FINISHED":OFF.includes(s)?"POSTPONED":"UPCOMING",
    clock:s==="PAUSED"?"HT":LIVE.includes(s)?"LIVE":null,date:x.utcDate,
    league:x.competition?.name??"",leagueLogo:x.competition?.emblem??"",
    home:{name:x.homeTeam?.shortName||x.homeTeam?.name||"",logo:x.homeTeam?.crest??""},
    away:{name:x.awayTeam?.shortName||x.awayTeam?.name||"",logo:x.awayTeam?.crest??""},
    score:[x.score?.fullTime?.home??null,x.score?.fullTime?.away??null],venue:x.venue??null};
}
