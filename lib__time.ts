import { TZ } from "./provider";
// YYYY-MM-DD for a moment, as seen in Baghdad (UTC+3, no DST).
export const dayStr=(d:Date)=>new Intl.DateTimeFormat("en-CA",{timeZone:TZ}).format(d);
export const addDays=(n:number)=>new Date(Date.now()+n*864e5);
export function rangeDates(range:string):string[]{
  const days = range==="live"?[-1,0] : range==="tomorrow"?[1] : range==="week"?[2,3,4,5,6,7,8] : [0];
  return days.map(n=>dayStr(addDays(n)));
}
export const hhmm=(iso:string,lang:string)=>new Intl.DateTimeFormat(lang,{timeZone:TZ,hour:"2-digit",minute:"2-digit",day:"numeric",month:"short"}).format(new Date(iso));
