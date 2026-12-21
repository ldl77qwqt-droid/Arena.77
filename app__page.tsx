"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { localTeam } from "@/lib/names";
import { LeaguePick, TeamsPanel, MatchInfo } from "@/lib/panels";
import { CompetitionsHub, SourcesPanel } from "@/lib/analytics";
import Landing from "@/lib/landing";
import { PlayerSearch } from "@/lib/players";
import SourcesFooter from "@/lib/sources";
import { motion } from "framer-motion";
import { LANGS, RTL, T, Lang } from "@/lib/i18n";
import { hhmm } from "@/lib/time";
import type { Match, Sport } from "@/lib/provider";

// Official X timeline embed (X may show it empty to visitors who are not logged in)
const XHTML='<a class="twitter-timeline" data-height="520" data-chrome="noheader nofooter transparent" data-dnt="true" href="https://twitter.com/FabrizioRomano">Fabrizio Romano</a>';
function Romano({ar}:{ar:boolean}){
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{ const w=window as any; const run=()=>w.twttr?.widgets?.load(ref.current);
    if(w.twttr?.widgets){ run(); return; }
    let s=document.getElementById("twitter-wjs") as HTMLScriptElement|null;
    if(!s){ s=document.createElement("script"); s.id="twitter-wjs"; s.async=true; s.src="https://platform.twitter.com/widgets.js"; document.body.appendChild(s); }
    s.addEventListener("load",run); return ()=>s?.removeEventListener("load",run); },[]);
  return(<section className="surface mt-6 p-3">
    <div ref={ref} className="max-h-[540px] overflow-y-auto" dangerouslySetInnerHTML={{__html:XHTML}}/>
    <a href="https://x.com/FabrizioRomano" target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm">{ar?"فتح حساب فابريزيو رومانو على X ↗":"Open Fabrizio Romano on X ↗"}</a>
  </section>);
}

// One shared clock for every countdown on the page
const clockSubs=new Set<()=>void>(); let clockId:ReturnType<typeof setInterval>|undefined;
function useNow(){
  const [now,setNow]=useState(()=>Date.now());
  useEffect(()=>{ const f=()=>setNow(Date.now()); clockSubs.add(f); f();
    if(!clockId) clockId=setInterval(()=>clockSubs.forEach(x=>x()),1000);
    return ()=>{ clockSubs.delete(f); if(!clockSubs.size&&clockId){ clearInterval(clockId); clockId=undefined; } }; },[]);
  return now;
}
function Countdown({iso,ar}:{iso:string;ar:boolean}){
  const left=Math.floor((new Date(iso).getTime()-useNow())/1000);
  if(left<=0) return <p className="countdown">{ar?"المباراة على وشك البدء":"Starting soon"}</p>;
  const d=Math.floor(left/86400), p=(n:number)=>String(n).padStart(2,"0");
  const hms=`${p(Math.floor(left%86400/3600))}:${p(Math.floor(left%3600/60))}:${p(left%60)}`;
  return <p className="countdown" role="timer">{ar?"تبدأ بعد":"Starts in"} {d>0&&`${d} ${ar?"يوم":"d"} `}<b>{hms}</b></p>;
}

// Previous meetings of the two teams (loaded when the row is opened)
function H2H({id,ar,tn}:{id:number;ar:boolean;tn:(n:string)=>string}){
  const [open,setOpen]=useState(false), [d,setD]=useState<any>(null), [bad,setBad]=useState(false);
  const toggle=async()=>{ setOpen(!open); if(open||d) return; setBad(false);
    try{ const r=await fetch(`/api/h2h?match=${id}`); if(!r.ok) throw 0; setD(await r.json()); }catch{ setBad(true); } };
  return(<div className="mt-3 text-xs">
    <button onClick={toggle} aria-expanded={open} className="surface w-full px-3 text-start opacity-80">{open?"▲":"▼"} {ar?"المواجهات السابقة":"Previous meetings"}</button>
    {open&&<div className="mt-2 tab-in">
      {bad?<p>{ar?"تعذر تحميل المواجهات":"Could not load"}</p>:!d?<div className="skeleton" aria-hidden="true"/>:d.total===0?<p>{ar?"ماكو مواجهات سابقة متوفرة":"No previous meetings found"}</p>:<>
        <p className="mb-2 opacity-80">{tn(d.home.name)} {d.home.wins} · {ar?"تعادل":"Draws"} {d.draws} · {tn(d.away.name)} {d.away.wins}</p>
        <ul className="divide-y divide-white/10">{d.matches.map((m:any,i:number)=><li key={i} className="flex justify-between gap-2 py-2"><span className="min-w-0 break-words">{tn(m.home)} {m.score[0]??"-"} : {m.score[1]??"-"} {tn(m.away)}</span><span className="shrink-0 opacity-60">{new Date(m.date).getFullYear()}</span></li>)}</ul></>}
    </div>}
  </div>);
}

// VAR archive: search links only, the site does not host or copy any video
function VarArchive({ar}:{ar:boolean}){
  const links:[string,string][]=[[ar?"فيديوهات قرارات الـVAR (يوتيوب)":"VAR decisions on YouTube","https://www.youtube.com/results?search_query=VAR+decisions+explained"],[ar?"أرشيف أخبار الـVAR (بحث)":"VAR news archive (search)","https://www.google.com/search?q=VAR+decisions+archive"]];
  return(<section className="mt-6"><h2 className="text-xl font-black">{ar?"أرشيف الـVAR":"VAR archive"}</h2>
    <ul className="mt-2 grid gap-2">{links.map(([t,u])=><li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className="surface block px-4 py-3 text-sm">{t} ↗</a></li>)}</ul></section>);
}

const TABS=[
  ["home","M3 11.5 12 4l9 7.5M5.5 10v10h5v-6h3v6h5V10","الرئيسية","Home"],
  ["search","M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14M16 16l4.5 4.5","بحث","Search"],
  ["reports","M5 20v-7M12 20V4M19 20v-11","التقارير","Reports"],
  ["teams","M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20M10 12a3.5 3.5 0 1 0 0-7a3.5 3.5 0 1 0 0 7M20 20v-1.5a3.5 3.5 0 0 0-2.5-3.3M15.5 5.2a3.5 3.5 0 0 1 0 6.6","الفرق","Teams"],
  ["winners","M8 4h8v5a4 4 0 0 1-8 0V4zM8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 13v4M8.5 20h7M10 17h4","البطولات","Winners"],
  ["settings","M4 7h9M17 7h3M15 5v4M4 17h3M11 17h9M9 15v4","الإعدادات","Settings"]] as const;
const RANGES=["live","today","tomorrow","week"] as const;
export default function Home(){
  const [lang,setLang]=useState<Lang>("ar"), [sport,setSport]=useState<Sport>("football"), [range,setRange]=useState<typeof RANGES[number]>("live");
  const [data,setData]=useState<{matches:Match[];fetchedAt:string;delayedSeconds:number}|null>(null), [err,setErr]=useState(false), [loading,setLoading]=useState(true);
  const [league,setLeague]=useState("PL"), [table,setTable]=useState<any[]>([]), [scorers,setScorers]=useState<any[]>([]);
  const [favs,setFavs]=useState<string[]>([]), [onlyFav,setOnlyFav]=useState(false), [ready,setReady]=useState(false);
  const [logo,setLogo]=useState(false), [photo,setPhoto]=useState(false); // your own photo: public__hero.jpg
  useEffect(()=>{ const i=new Image(); i.onload=()=>setPhoto(true); i.src="/hero.jpg"; const l=new Image(); l.onload=()=>setLogo(true); l.src="/logo.png"; },[]);
  const [tab,setTab]=useState<typeof TABS[number][0]>("home"), [q,setQ]=useState(""), [sMode,setSMode]=useState<"matches"|"players">("matches");
  const ar=lang==="ar";
  const t=T[lang];
  const tn=(n:string)=>localTeam(n,lang);
  const [entered,setEntered]=useState<boolean|null>(null), [hubInit,setHubInit]=useState<"winners"|"analytics">("winners");
  useEffect(()=>{ try{ setEntered(sessionStorage.getItem("24h-entered")==="1"); }catch{ setEntered(true); } },[]);
  const enter=(to?:"analytics")=>{ try{ sessionStorage.setItem("24h-entered","1"); }catch{} if(to){ setHubInit(to); setTab("winners"); } setEntered(true); };

  // Preferences live on the visitor's own device
  useEffect(()=>{ try{ const p=JSON.parse(localStorage.getItem("arena-prefs")||"{}");
      if(p.lang in LANGS) setLang(p.lang); if(p.sport==="football") setSport(p.sport);
      if(RANGES.includes(p.range)) setRange(p.range); if(Array.isArray(p.favs)) setFavs(p.favs); setOnlyFav(!!p.onlyFav);
    }catch{} setReady(true); },[]);
  useEffect(()=>{ if(!ready) return; try{ localStorage.setItem("arena-prefs",JSON.stringify({lang,sport,range,favs,onlyFav})); }catch{} },[ready,lang,sport,range,favs,onlyFav]);

  // The logo URL identifies a league or team (names can repeat)
  const star=(k:string,name:string)=><button onClick={()=>setFavs(f=>f.includes(k)?f.filter(x=>x!==k):[...f,k])} aria-label={`★ ${name}`} aria-pressed={favs.includes(k)} className={`star${favs.includes(k)?" is-on":""}`}>{favs.includes(k)?"★":"☆"}</button>;
  const rank=(m:Match)=>(favs.includes(m.home.logo)||favs.includes(m.away.logo)?2:0)+(favs.includes(m.leagueLogo)?1:0);
  const shown=[...(data?.matches??[])].filter(m=>!onlyFav||rank(m)>0).filter(m=>tab!=="search"||`${m.home.name} ${m.away.name} ${tn(m.home.name)} ${tn(m.away.name)} ${m.league}`.toLowerCase().includes(q.trim().toLowerCase())).sort((a,b)=>rank(b)-rank(a));

  const prevGoals=useRef<Record<number,number>>({});
  const [alerts,setAlerts]=useState<{k:number;m:Match}[]>([]);
  const load=useCallback(async()=>{
    try{ const r=await fetch(`/api/matches?sport=${sport}&range=${range}`); if(!r.ok) throw 0; const j=await r.json(); setData(j); setErr(false);
      const fresh:Match[]=[]; for(const m of j.matches as Match[]){ const g=(m.score[0]??0)+(m.score[1]??0), was=prevGoals.current[m.id];
        if(m.status==="LIVE"&&was!==undefined&&g>was) fresh.push(m); prevGoals.current[m.id]=g; }
      if(fresh.length){ navigator.vibrate?.(200); fresh.forEach(m=>{ const k=Date.now()+m.id; setAlerts(a=>[...a,{k,m}]); setTimeout(()=>setAlerts(a=>a.filter(x=>x.k!==k)),9000); }); } }
    catch{ setErr(true);} finally{ setLoading(false);}
  },[sport,range]);
  useEffect(()=>{ if(!ready) return; setLoading(true); load(); if(range!=="live") return; const id=setInterval(load,20000); return()=>clearInterval(id); },[load,range,ready]);

  useEffect(()=>{ if(sport!=="football"||tab!=="reports") return;
    fetch(`/api/standings?league=${league}`).then(r=>r.json()).then(j=>setTable(j.table??[])).catch(()=>setTable([]));
    fetch(`/api/topscorers?league=${league}`).then(r=>r.json()).then(j=>setScorers(j.players??[])).catch(()=>setScorers([]));
  },[league,sport,tab]);

  const label=(m:Match)=>m.status==="LIVE"?t.live:m.status==="FINISHED"?t.finished:m.status==="POSTPONED"?t.postponed:t.upcoming;
  if(entered===null) return <div style={{minHeight:"100dvh",background:"#07090D"}} aria-hidden="true"/>;
  if(!entered) return <Landing ar={ar} setLang={setLang} tn={tn} onEnter={enter}/>;
  return(
  <main dir={RTL.includes(lang)?"rtl":"ltr"} className={`shell ${RTL.includes(lang)?"arabic":"english"} ${tab==="home"?"":"calm"}`}>
    <header className="px-1 py-2">
      <div className="brand">{logo&&<img src="/logo.png" alt="" className="brand__img"/>}<h1 className="logo silver-blue-text title-in">24HOURS</h1></div>
    </header>
    {photo&&<img src="/hero.jpg" alt="" className="mt-4 aspect-[16/9] w-full object-cover"/>}
    {tab==="search"&&<div className="mt-4 flex gap-2" role="tablist">{([["matches","المباريات","Matches"],["players","اللاعبون","Players"]] as const).map(([k,a,e])=><button key={k} role="tab" aria-selected={sMode===k} onClick={()=>setSMode(k)} className={`px-4 text-sm ${sMode===k?"chip-on":"surface"}`}>{ar?a:e}</button>)}</div>}
    {tab==="search"&&sMode==="players"&&<PlayerSearch league={league} setLeague={setLeague} ar={ar} tn={tn}/>}
    {tab==="search"&&sMode==="matches"&&<input type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder={ar?"ابحث عن فريق أو دوري":"Search team or league"} aria-label={ar?"بحث":"Search"} className="surface mt-4 w-full rounded-xl px-4 py-3 text-base"/>}
    {(tab==="home"||(tab==="search"&&sMode==="matches"))&&<>
    <div className="mt-5 flex gap-2">
      {(["football"] as Sport[]).map(s=><button key={s} onClick={()=>setSport(s)} className={`rounded-full px-4 py-1.5 text-sm ${sport===s?"chip-on":"surface"}`}>{t[s]}</button>)}
    </div>
    <nav aria-label={ar?"الفترة":"Range"} className="mt-3 flex flex-wrap gap-2">
      {RANGES.map(r=><button key={r} onClick={()=>setRange(r)} className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm ${range===r?"chip-on":"surface"}`}>{t[r]}</button>)}
    </nav>
    <p className="mt-2 text-xs opacity-60">{t.tz} · {data&&`${t.updated}: ${new Date(data.fetchedAt).toLocaleTimeString(lang,{timeZone:"Asia/Baghdad"})}`}{range==="live"&&" · 20s"}</p>

    <section className="match-list mt-4">
      {loading&&[0,1,2].map(i=><div key={i} className="skeleton" aria-hidden="true"/>)}
      {err&&<p className="surface p-4 text-sm">{t.error}</p>}
      {!loading&&!err&&shown.length===0&&<p className="surface p-4 text-sm">{t.none}</p>}
      {shown.map(m=>(
        <motion.article key={m.id} layout className={`match${m.status==="LIVE"?" match--live":""}`}>
          <div className="flex items-center justify-between text-xs opacity-70">
            <span className="flex items-center gap-1"><img src={m.leagueLogo} alt="" loading="lazy" className="h-4 w-4"/>{m.league}{star(m.leagueLogo,m.league)}</span>
            <span className={m.status==="LIVE"?"font-bold text-red-400":""}>{label(m)}{m.status==="LIVE"&&m.clock?` · ${m.clock}`:""}</span>
          </div>
          <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 text-sm">
            <span className="flex min-w-0 items-center gap-2"><img src={m.home.logo} alt="" loading="lazy" className="h-7 w-7 shrink-0"/>{tn(m.home.name)}{star(m.home.logo,m.home.name)}</span>
            <span className="text-lg font-black tabular-nums">{m.status==="UPCOMING"?hhmm(m.date,lang):`${m.score[0]??0} - ${m.score[1]??0}`}</span>
            <span className="flex min-w-0 items-center justify-end gap-2">{star(m.away.logo,m.away.name)}{tn(m.away.name)}<img src={m.away.logo} alt="" loading="lazy" className="h-7 w-7 shrink-0"/></span>
          </div>
                    {m.status==="UPCOMING"&&<Countdown iso={m.date} ar={ar}/>}
          <MatchInfo id={m.id} ar={ar} tn={tn}/>
          <H2H id={m.id} ar={ar} tn={tn}/>
          {m.venue&&<p className="mt-2 text-xs opacity-50">{m.venue}</p>}
        </motion.article>))}
    </section>

    </>}

    {tab==="home"&&<Romano ar={ar}/>}
    {tab==="home"&&<VarArchive ar={ar}/>}
    {tab==="home"&&<button onClick={()=>{setHubInit("analytics");setTab("winners");window.scrollTo({top:0})}} className="surface mt-6 flex w-full items-center justify-between gap-3 px-4 py-3 text-start text-sm"><span><b className="block">{ar?"التحليلات المتقدمة":"Advanced analytics"}</b><span className="opacity-70">{ar?"xG وxA والتسديدات والخرائط ومقارنة اللاعبين":"xG, xA, shots, maps and player comparison"}</span></span><span aria-hidden="true">→</span></button>}

    {tab==="reports"&&sport!=="football"&&<p className="surface mt-6 p-4 text-sm">{ar?"التقارير متوفرة لكرة القدم فقط. بدّل الرياضة من الرئيسية.":"Reports are available for football only."}</p>}
    {tab==="reports"&&sport==="football"&&<section className="mt-6">
      <div className="flex items-center gap-2"><h2 className="text-2xl font-black">{t.standings}</h2>
        <LeaguePick value={league} onChange={setLeague} ar={ar}/></div>
      <div className="surface mt-3 overflow-x-auto"><table className="w-full text-xs"><tbody>
        {table.map(r=><tr key={r.rank} className="border-b border-white/10"><td className="p-2">{r.rank}</td><td className="flex items-center gap-2 p-2"><img src={r.logo} alt="" className="h-4 w-4"/>{tn(r.team)}</td><td>{r.p}</td><td>{r.w}-{r.d}-{r.l}</td><td>{r.gd}</td><td className="font-bold">{r.pts} {t.pts}</td><td className="p-2 tracking-widest">{r.form}</td></tr>)}
      </tbody></table></div>
      <h2 className="mt-8 text-2xl font-black">{t.scorers}</h2>
      <ul className="surface mt-3 divide-y divide-white/10 text-sm">{scorers.map(p=><li key={p.name} className="flex items-center justify-between gap-3 p-3"><span className="min-w-0 break-words">{p.name} <span className="opacity-50">· {tn(p.team)}</span></span><span className="shrink-0 tabular-nums"><b>{p.goals}</b><span className="opacity-60"> · {ar?"صناعة":"A"} {p.assists??0}</span></span></li>)}</ul>
      {scorers.some(p=>p.assists>0)&&<>
        <h2 className="mt-8 text-2xl font-black">{ar?"الصناعة (بين أبرز الهدافين)":"Assists (among top scorers)"}</h2>
        <ul className="surface mt-3 divide-y divide-white/10 text-sm">{[...scorers].filter(p=>p.assists>0).sort((x,y)=>y.assists-x.assists).map(p=><li key={p.name} className="flex items-center justify-between gap-3 p-3"><span className="min-w-0 break-words">{p.name} <span className="opacity-50">· {tn(p.team)}</span></span><b className="shrink-0">{p.assists}</b></li>)}</ul></>}
    </section>}
    {tab==="teams"&&<TeamsPanel league={league} setLeague={setLeague} ar={ar} tn={tn}/>}
    {tab==="winners"&&<CompetitionsHub key={hubInit} initial={hubInit} league={league} setLeague={setLeague} ar={ar} tn={tn}/>}
    {tab==="settings"&&<section className="mt-6 space-y-4">
      <h2 className="text-2xl font-black">{ar?"الإعدادات":"Settings"}</h2>
      <label className="surface flex items-center justify-between p-4 text-sm">{ar?"اللغة":"Language"}
      <select value={lang} onChange={e=>setLang(e.target.value as Lang)} className="surface rounded-lg bg-transparent px-2 py-1 text-sm">
        {Object.entries(LANGS).map(([k,v])=><option key={k} value={k}>{v}</option>)}
      </select>
      </label>
    <button onClick={()=>setOnlyFav(v=>!v)} aria-pressed={onlyFav} className={`block w-full rounded-lg px-3 py-1.5 text-sm ${onlyFav?"chip-on":"surface"}`}>{lang==="ar"?"★ مفضلتي فقط":"★ Favorites"}</button>
      <button onClick={()=>{setFavs([]);setOnlyFav(false);}} className="surface w-full rounded-lg px-3 py-2 text-sm">{ar?`مسح المفضلة (${favs.length})`:`Clear favorites (${favs.length})`}</button>
      <SourcesPanel ar={ar}/>
    </section>}

    <div role="status" aria-live="polite" className="goal-alerts">{alerts.map(({k,m})=><p key={k} className="goal-alert"><b>{ar?"هدف!":"Goal!"}</b> {tn(m.home.name)} {m.score[0]} - {m.score[1]} {tn(m.away.name)}</p>)}</div>
    <SourcesFooter ar={ar}/>
    <footer className="signature" aria-label="signature">MO77</footer>
    <nav aria-label={ar?"التنقل الرئيسي":"Main navigation"} className="app-nav">
      <svg width="0" height="0" aria-hidden="true" focusable="false"><defs><linearGradient id="nav-grad" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22"><stop offset="0" style={{stopColor:"var(--p1)"}}/><stop offset="1" style={{stopColor:"var(--p-soft)"}}/></linearGradient></defs></svg>
      <ul className="app-nav__list">
        {TABS.map(([k,d,a,en])=><li key={k}><button onClick={()=>{setTab(k);window.scrollTo({top:0,behavior:"smooth"});}} aria-current={tab===k?"page":undefined} className="app-nav__item">
          <svg viewBox="0 0 24 24" fill="none" stroke="url(#nav-grad)" strokeWidth={tab===k?2.2:1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg>
          <span>{ar?a:en}</span></button></li>)}
      </ul>
    </nav>
  </main>);
}
