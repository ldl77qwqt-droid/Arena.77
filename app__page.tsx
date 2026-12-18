"use client";
import { useEffect, useRef, useState, useCallback } from "react";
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
  return(<section className="glass mt-6 rounded-2xl p-3">
    <div ref={ref} className="max-h-[540px] overflow-y-auto" dangerouslySetInnerHTML={{__html:XHTML}}/>
    <a href="https://x.com/FabrizioRomano" target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm">{ar?"فتح حساب فابريزيو رومانو على X ↗":"Open Fabrizio Romano on X ↗"}</a>
  </section>);
}

// Tap to open a match: goals, cards and VAR decisions (one request per opening)
function Events({id}:{id:number}){
  const [open,setOpen]=useState(false), [varOnly,setVarOnly]=useState(false), [list,setList]=useState<any[]|null>(null), [bad,setBad]=useState(false);
  const toggle=async()=>{ setOpen(!open); if(open) return; setBad(false);
    try{ const r=await fetch(`/api/events?fixture=${id}`); if(!r.ok) throw 0; setList((await r.json()).events); }catch{ setBad(true); } };
  const shown=(list??[]).filter(e=>!varOnly||e.type==="Var");
  const icon=(e:any)=>e.type==="Goal"?"●":e.type==="Var"?"VAR":e.type==="subst"?"⇄":<span className={e.detail?.includes("Red")?"text-red-700":"text-amber-500"}>■</span>;
  return(<div className="mt-3 border-t border-black/10 pt-2 text-xs">
    <button onClick={toggle} aria-expanded={open} className="w-full py-1 opacity-70">{open?"▲":"▼"} الأحداث و VAR</button>
    {open&&<motion.div initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}}>
      <button onClick={()=>setVarOnly(!varOnly)} aria-pressed={varOnly} className={`my-2 rounded-lg px-3 py-1 ${varOnly?"chip-on":"glass"}`}>VAR فقط</button>
      {bad?<p>تعذر تحميل الأحداث</p>:!list?<p className="animate-pulse">…</p>:shown.length===0?<p>ماكو أحداث متوفرة</p>:
        <ul className="space-y-1">{shown.map((e,i)=><li key={i} className={e.type==="Var"?"font-bold text-amber-700":""}>{e.min} {icon(e)} {e.player} · {e.team}{e.type==="Var"?` · ${e.detail}`:""}</li>)}</ul>}
    </motion.div>}
  </div>);
}

const TABS=[
  ["home","M3 11.5 12 4l9 7.5M5.5 10v10h5v-6h3v6h5V10","الرئيسية","Home"],
  ["search","M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14M16 16l4.5 4.5","بحث","Search"],
  ["reports","M5 20v-7M12 20V4M19 20v-11","التقارير","Reports"],
  ["settings","M4 7h9M17 7h3M15 5v4M4 17h3M11 17h9M9 15v4","الإعدادات","Settings"]] as const;
const RANGES=["live","today","tomorrow","week"] as const;
export default function Home(){
  const [lang,setLang]=useState<Lang>("ar"), [sport,setSport]=useState<Sport>("football"), [range,setRange]=useState<typeof RANGES[number]>("live");
  const [data,setData]=useState<{matches:Match[];fetchedAt:string;delayedSeconds:number}|null>(null), [err,setErr]=useState(false), [loading,setLoading]=useState(true);
  const [league,setLeague]=useState("PL"), [table,setTable]=useState<any[]>([]), [scorers,setScorers]=useState<any[]>([]);
  const [favs,setFavs]=useState<string[]>([]), [onlyFav,setOnlyFav]=useState(false), [ready,setReady]=useState(false);
  const [photo,setPhoto]=useState(false); // your own photo: public__hero.jpg
  useEffect(()=>{ const i=new Image(); i.onload=()=>setPhoto(true); i.src="/hero.jpg"; },[]);
  const [tab,setTab]=useState<typeof TABS[number][0]>("home"), [q,setQ]=useState("");
  const ar=lang==="ar";
  const t=T[lang];

  // Preferences live on the visitor's own device
  useEffect(()=>{ try{ const p=JSON.parse(localStorage.getItem("arena-prefs")||"{}");
      if(p.lang in LANGS) setLang(p.lang); if(p.sport==="football") setSport(p.sport);
      if(RANGES.includes(p.range)) setRange(p.range); if(Array.isArray(p.favs)) setFavs(p.favs); setOnlyFav(!!p.onlyFav);
    }catch{} setReady(true); },[]);
  useEffect(()=>{ if(!ready) return; try{ localStorage.setItem("arena-prefs",JSON.stringify({lang,sport,range,favs,onlyFav})); }catch{} },[ready,lang,sport,range,favs,onlyFav]);

  // The logo URL identifies a league or team (names can repeat)
  const star=(k:string,name:string)=><button onClick={()=>setFavs(f=>f.includes(k)?f.filter(x=>x!==k):[...f,k])} aria-label={`★ ${name}`} aria-pressed={favs.includes(k)} className={`p-1 text-base ${favs.includes(k)?"text-amber-500":"opacity-40"}`}>{favs.includes(k)?"★":"☆"}</button>;
  const rank=(m:Match)=>(favs.includes(m.home.logo)||favs.includes(m.away.logo)?2:0)+(favs.includes(m.leagueLogo)?1:0);
  const shown=[...(data?.matches??[])].filter(m=>!onlyFav||rank(m)>0).filter(m=>tab!=="search"||`${m.home.name} ${m.away.name} ${m.league}`.toLowerCase().includes(q.trim().toLowerCase())).sort((a,b)=>rank(b)-rank(a));

  const load=useCallback(async()=>{
    try{ const r=await fetch(`/api/matches?sport=${sport}&range=${range}`); if(!r.ok) throw 0; setData(await r.json()); setErr(false);}
    catch{ setErr(true);} finally{ setLoading(false);}
  },[sport,range]);
  useEffect(()=>{ if(!ready) return; setLoading(true); load(); if(range!=="live") return; const id=setInterval(load,20000); return()=>clearInterval(id); },[load,range,ready]);

  useEffect(()=>{ if(sport!=="football"||tab!=="reports") return;
    fetch(`/api/standings?league=${league}`).then(r=>r.json()).then(j=>setTable(j.table??[])).catch(()=>setTable([]));
    fetch(`/api/topscorers?league=${league}`).then(r=>r.json()).then(j=>setScorers(j.players??[])).catch(()=>setScorers([]));
  },[league,sport,tab]);

  const label=(m:Match)=>m.status==="LIVE"?t.live:m.status==="FINISHED"?t.finished:m.status==="POSTPONED"?t.postponed:t.upcoming;
  return(
  <main dir={RTL.includes(lang)?"rtl":"ltr"} className={`mx-auto max-w-3xl px-4 pb-36 pt-6 ${RTL.includes(lang)?"arabic":"english"} ${tab==="home"?"":"calm"}`}>
    <header className="rounded-3xl bg-[#0E1626] px-5 py-4 shadow-[0_12px_35px_rgba(14,22,38,.35)]">
      <h1 className="silver-blue-text title-in text-5xl font-black leading-tight">ARENA X</h1>
    </header>
    {photo&&<img src="/hero.jpg" alt="" className="mt-4 aspect-[16/9] w-full object-cover"/>}
    {tab==="search"&&<input type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder={ar?"ابحث عن فريق أو دوري":"Search team or league"} aria-label={ar?"بحث":"Search"} className="glass mt-4 w-full rounded-xl px-4 py-3 text-base"/>}
    {(tab==="home"||tab==="search")&&<>
    <div className="mt-5 flex gap-2">
      {(["football"] as Sport[]).map(s=><button key={s} onClick={()=>setSport(s)} className={`rounded-full px-4 py-1.5 text-sm ${sport===s?"chip-on":"glass"}`}>{t[s]}</button>)}
    </div>
    <nav className="mt-3 flex gap-2 overflow-x-auto">
      {RANGES.map(r=><button key={r} onClick={()=>setRange(r)} className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm ${range===r?"chip-on":"glass"}`}>{t[r]}</button>)}
    </nav>
    <p className="mt-2 text-xs opacity-60">{t.tz} · {data&&`${t.updated}: ${new Date(data.fetchedAt).toLocaleTimeString(lang,{timeZone:"Asia/Baghdad"})}`}{range==="live"&&" · 20s"}</p>

    <section className="mt-4 divide-y divide-black/15 border-t border-black">
      {loading&&[0,1,2].map(i=><div key={i} className="glass h-20 animate-pulse rounded-2xl"/>)}
      {err&&<p className="glass rounded-2xl p-4 text-sm">{t.error}</p>}
      {!loading&&!err&&shown.length===0&&<p className="glass rounded-2xl p-4 text-sm">{t.none}</p>}
      {shown.map(m=>(
        <motion.article key={m.id} layout className="py-5 first:py-8">
          <div className="flex items-center justify-between text-xs opacity-70">
            <span className="flex items-center gap-1"><img src={m.leagueLogo} alt="" loading="lazy" className="h-4 w-4"/>{m.league}{star(m.leagueLogo,m.league)}</span>
            <span className={m.status==="LIVE"?"font-bold text-red-700":""}>{label(m)}{m.status==="LIVE"&&m.clock?` · ${m.clock}`:""}</span>
          </div>
          <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-sm">
            <span className="flex items-center gap-2"><img src={m.home.logo} alt="" loading="lazy" className="h-7 w-7"/>{m.home.name}{star(m.home.logo,m.home.name)}</span>
            <span className="text-lg font-black tabular-nums">{m.status==="UPCOMING"?hhmm(m.date,lang):`${m.score[0]??0} - ${m.score[1]??0}`}</span>
            <span className="flex items-center justify-end gap-2">{star(m.away.logo,m.away.name)}{m.away.name}<img src={m.away.logo} alt="" loading="lazy" className="h-7 w-7"/></span>
          </div>
                    {m.venue&&<p className="mt-2 text-xs opacity-50">{m.venue}</p>}
        </motion.article>))}
    </section>

    </>}

    {tab==="home"&&<Romano ar={ar}/>}

    {tab==="reports"&&sport!=="football"&&<p className="glass mt-6 rounded-2xl p-4 text-sm">{ar?"التقارير متوفرة لكرة القدم فقط. بدّل الرياضة من الرئيسية.":"Reports are available for football only."}</p>}
    {tab==="reports"&&sport==="football"&&<section className="mt-6">
      <div className="flex items-center gap-2"><h2 className="text-2xl font-black">{t.standings}</h2>
        <select value={league} onChange={e=>setLeague(e.target.value)} aria-label={t.league} className="glass rounded-lg bg-transparent px-2 py-1 text-xs">{[["PL","Premier League"],["PD","La Liga"],["SA","Serie A"],["BL1","Bundesliga"],["FL1","Ligue 1"],["CL","Champions League"],["DED","Eredivisie"],["PPL","Primeira Liga"],["ELC","Championship"]].map(([c,n])=><option key={c} value={c}>{n}</option>)}</select></div>
      <div className="glass mt-3 overflow-x-auto rounded-2xl"><table className="w-full text-xs"><tbody>
        {table.map(r=><tr key={r.rank} className="border-b border-black/10"><td className="p-2">{r.rank}</td><td className="flex items-center gap-2 p-2"><img src={r.logo} alt="" className="h-4 w-4"/>{r.team}</td><td>{r.p}</td><td>{r.w}-{r.d}-{r.l}</td><td>{r.gd}</td><td className="font-bold">{r.pts} {t.pts}</td><td className="p-2 tracking-widest">{r.form}</td></tr>)}
      </tbody></table></div>
      <h2 className="mt-8 text-2xl font-black">{t.scorers}</h2>
      <ul className="glass mt-3 divide-y divide-black/10 rounded-2xl text-sm">{scorers.map(p=><li key={p.name} className="flex justify-between p-3"><span>{p.name} <span className="opacity-50">· {p.team}</span></span><b>{p.goals}</b></li>)}</ul>
    </section>}
    {tab==="settings"&&<section className="mt-6 space-y-4">
      <h2 className="text-2xl font-black">{ar?"الإعدادات":"Settings"}</h2>
      <label className="glass flex items-center justify-between rounded-2xl p-4 text-sm">{ar?"اللغة":"Language"}
      <select value={lang} onChange={e=>setLang(e.target.value as Lang)} className="glass rounded-lg bg-transparent px-2 py-1 text-sm">
        {Object.entries(LANGS).map(([k,v])=><option key={k} value={k}>{v}</option>)}
      </select>
      </label>
    <button onClick={()=>setOnlyFav(v=>!v)} aria-pressed={onlyFav} className={`block w-full rounded-lg px-3 py-1.5 text-sm ${onlyFav?"chip-on":"glass"}`}>{lang==="ar"?"★ مفضلتي فقط":"★ Favorites"}</button>
      <button onClick={()=>{setFavs([]);setOnlyFav(false);}} className="glass w-full rounded-lg px-3 py-2 text-sm">{ar?`مسح المفضلة (${favs.length})`:`Clear favorites (${favs.length})`}</button>
    </section>}

    <nav aria-label="tabs" className="fixed inset-x-4 z-10 mx-auto flex max-w-sm justify-around rounded-[28px] border border-white/10 bg-[#202020] p-2" style={{bottom:"calc(12px + env(safe-area-inset-bottom))",boxShadow:"0 12px 35px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)"}}>
      {TABS.map(([k,d,a,en])=><motion.button key={k} whileTap={{scale:.9}} animate={{y:tab===k?-6:0}} onClick={()=>{setTab(k);window.scrollTo(0,0);}} aria-current={tab===k?"page":undefined} className="flex flex-1 flex-col items-center gap-1 rounded-2xl py-2 text-[11px] text-[#C6A875]" style={tab===k?{background:"rgba(198,168,117,0.12)",boxShadow:"0 0 22px rgba(198,168,117,0.3)"}:undefined}>
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={tab===k?2.2:1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg>
        {lang==="ar"?a:en}</motion.button>)}
    </nav>
  </main>);
}
