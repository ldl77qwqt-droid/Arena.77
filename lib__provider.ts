// Server-only. Football + basketball via API-Sports (verify coverage per league in your plan).
const HOST = { football:"https://v3.football.api-sports.io", basketball:"https://v1.basketball.api-sports.io" };
export const TZ = "Asia/Baghdad";
export type Sport = "football"|"basketball";
export type Status = "LIVE"|"UPCOMING"|"FINISHED"|"POSTPONED";
export interface Match { id:number; sport:Sport; status:Status; clock:string|null; date:string; league:string; leagueLogo:string;
  home:{name:string;logo:string}; away:{name:string;logo:string}; score:[number|null,number|null]; venue:string|null }

export async function api(sport:Sport, path:string, revalidate:number){
  const key = process.env.API_SPORTS_KEY;
  if(!key) throw new Error("API_SPORTS_KEY is not set");
  const r = await fetch(HOST[sport]+path,{headers:{"x-apisports-key":key},next:{revalidate}});
  if(!r.ok) throw new Error("Provider HTTP "+r.status);
  const j = await r.json();
  if(j.errors && Object.keys(j.errors).length && !Array.isArray(j.errors)) throw new Error(JSON.stringify(j.errors));
  return j.response as any[];
}
const FB_LIVE=["1H","HT","2H","ET","BT","P","LIVE","INT"], FB_DONE=["FT","AET","PEN"], BB_LIVE=["Q1","Q2","Q3","Q4","OT","BT","HT"], BB_DONE=["FT","AOT"];
function status(s:string,live:string[],done:string[]):Status{
  if(live.includes(s)) return "LIVE"; if(done.includes(s)) return "FINISHED";
  if(["PST","POST","CANC","SUSP","ABD","AWD"].includes(s)) return "POSTPONED"; return "UPCOMING";
}
export function normalize(sport:Sport,x:any):Match{
  if(sport==="football"){
    const s=x.fixture.status.short;
    return {id:x.fixture.id,sport,status:status(s,FB_LIVE,FB_DONE),clock:x.fixture.status.elapsed?x.fixture.status.elapsed+"'":s,date:x.fixture.date,
      league:x.league.name,leagueLogo:x.league.logo,home:{name:x.teams.home.name,logo:x.teams.home.logo},away:{name:x.teams.away.name,logo:x.teams.away.logo},
      score:[x.goals.home,x.goals.away],venue:x.fixture.venue?.name??null};
  }
  const s=x.status.short;
  return {id:x.id,sport,status:status(s,BB_LIVE,BB_DONE),clock:x.status.timer?`${s} ${x.status.timer}'`:s,date:x.date,
    league:x.league.name,leagueLogo:x.league.logo,home:{name:x.teams.home.name,logo:x.teams.home.logo},away:{name:x.teams.away.name,logo:x.teams.away.logo},
    score:[x.scores.home.total,x.scores.away.total],venue:null};
}
