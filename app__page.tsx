"use client";
import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { LANGS, RTL, T, Lang } from "@/lib/i18n";
import { hhmm } from "@/lib/time";
import type { Match, Sport } from "@/lib/provider";

const RANGES=["live","today","tomorrow","week"] as const;
export default function Home(){
  const [lang,setLang]=useState<Lang>("ar"), [sport,setSport]=useState<Sport>("football"), [range,setRange]=useState<typeof RANGES[number]>("live");
  const [data,setData]=useState<{matches:Match[];fetchedAt:string;delayedSeconds:number}|null>(null), [err,setErr]=useState(false), [loading,setLoading]=useState(true);
  const [league,setLeague]=useState("39"), [table,setTable]=useState<any[]>([]), [scorers,setScorers]=useState<any[]>([]);
  const t=T[lang];

  const load=useCallback(async()=>{
    try{ const r=await fetch(`/api/matches?sport=${sport}&range=${range}`); if(!r.ok) throw 0; setData(await r.json()); setErr(false);}
    catch{ setErr(true);} finally{ setLoading(false);}
  },[sport,range]);
  useEffect(()=>{ setLoading(true); load(); if(range!=="live") return; const id=setInterval(load,20000); return()=>clearInterval(id); },[load,range]);

  useEffect(()=>{ if(sport!=="football") return;
    fetch(`/api/standings?league=${league}`).then(r=>r.json()).then(j=>setTable(j.table??[])).catch(()=>setTable([]));
    fetch(`/api/topscorers?league=${league}`).then(r=>r.json()).then(j=>setScorers(j.players??[])).catch(()=>setScorers([]));
  },[league,sport]);

  const label=(m:Match)=>m.status==="LIVE"?t.live:m.status==="FINISHED"?t.finished:m.status==="POSTPONED"?t.postponed:t.upcoming;
  return(
  <main dir={RTL.includes(lang)?"rtl":"ltr"} className="mx-auto max-w-3xl px-4 pb-24 pt-6">
    <header className="flex items-center justify-between">
      <h1 className="bg-gradient-to-r from-vio to-volt bg-clip-text text-2xl font-black tracking-tight text-transparent">ARENA X</h1>
      <select value={lang} onChange={e=>setLang(e.target.value as Lang)} className="glass rounded-lg bg-transparent px-2 py-1 text-sm">
        {Object.entries(LANGS).map(([k,v])=><option key={k} value={k} className="bg-black">{v}</option>)}
      </select>
    </header>
    <div className="mt-5 flex gap-2">
      {(["football","basketball"] as Sport[]).map(s=><button key={s} onClick={()=>setSport(s)} className={`rounded-full px-4 py-1.5 text-sm ${sport===s?"bg-vio text-white":"glass"}`}>{s==="football"?"⚽ ":"🏀 "}{t[s]}</button>)}
    </div>
    <nav className="mt-3 flex gap-2 overflow-x-auto">
      {RANGES.map(r=><button key={r} onClick={()=>setRange(r)} className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm ${range===r?"bg-volt text-white":"glass"}`}>{t[r]}</button>)}
    </nav>
    <p className="mt-2 text-xs opacity-60">{t.tz} · {data&&`${t.updated}: ${new Date(data.fetchedAt).toLocaleTimeString(lang,{timeZone:"Asia/Baghdad"})}`}{range==="live"&&" · 20s"}</p>

    <section className="mt-4 space-y-3">
      {loading&&[0,1,2].map(i=><div key={i} className="glass h-20 animate-pulse rounded-2xl"/>)}
      {err&&<p className="glass rounded-2xl p-4 text-sm">{t.error}</p>}
      {!loading&&!err&&data?.matches.length===0&&<p className="glass rounded-2xl p-4 text-sm">{t.none}</p>}
      {data?.matches.map(m=>(
        <motion.article key={m.id} layout className="glass rounded-2xl p-4">
          <div className="flex items-center justify-between text-xs opacity-70">
            <span className="flex items-center gap-1"><img src={m.leagueLogo} alt="" loading="lazy" className="h-4 w-4"/>{m.league}</span>
            <span className={m.status==="LIVE"?"font-bold text-red-400":""}>{label(m)}{m.status==="LIVE"&&m.clock?` · ${m.clock}`:""}</span>
          </div>
          <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-sm">
            <span className="flex items-center gap-2"><img src={m.home.logo} alt="" loading="lazy" className="h-7 w-7"/>{m.home.name}</span>
            <span className="text-lg font-black tabular-nums">{m.status==="UPCOMING"?hhmm(m.date,lang):`${m.score[0]??0} - ${m.score[1]??0}`}</span>
            <span className="flex items-center justify-end gap-2">{m.away.name}<img src={m.away.logo} alt="" loading="lazy" className="h-7 w-7"/></span>
          </div>
          {m.venue&&<p className="mt-2 text-xs opacity-50">{m.venue}</p>}
        </motion.article>))}
    </section>

    {sport==="football"&&<section className="mt-8">
      <div className="flex items-center gap-2"><h2 className="font-bold">{t.standings}</h2>
        <input value={league} onChange={e=>setLeague(e.target.value)} aria-label={t.league} placeholder={t.league} className="glass w-24 rounded-lg bg-transparent px-2 py-1 text-xs"/></div>
      <div className="glass mt-3 overflow-x-auto rounded-2xl"><table className="w-full text-xs"><tbody>
        {table.map(r=><tr key={r.rank} className="border-b border-white/5"><td className="p-2">{r.rank}</td><td className="flex items-center gap-2 p-2"><img src={r.logo} alt="" className="h-4 w-4"/>{r.team}</td><td>{r.p}</td><td>{r.w}-{r.d}-{r.l}</td><td>{r.gd}</td><td className="font-bold">{r.pts} {t.pts}</td><td className="p-2 tracking-widest">{r.form}</td></tr>)}
      </tbody></table></div>
      <h2 className="mt-6 font-bold">{t.scorers}</h2>
      <ul className="glass mt-3 divide-y divide-white/5 rounded-2xl text-sm">{scorers.map(p=><li key={p.name} className="flex justify-between p-3"><span>{p.name} <span className="opacity-50">· {p.team}</span></span><b>{p.goals}</b></li>)}</ul>
    </section>}
  </main>);
}
