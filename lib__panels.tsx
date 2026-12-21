"use client";
import { useEffect, useState } from "react";

export const COMPS: [string, string, string][] = [
  ["PL","الدوري الإنجليزي","Premier League"],["PD","الدوري الإسباني","La Liga"],["SA","الدوري الإيطالي","Serie A"],
  ["BL1","الدوري الألماني","Bundesliga"],["FL1","الدوري الفرنسي","Ligue 1"],["CL","دوري أبطال أوروبا","Champions League"],
  ["WC","كأس العالم","World Cup"],["EC","كأس أمم أوروبا","European Championship"],["DED","الدوري الهولندي","Eredivisie"],
  ["PPL","الدوري البرتغالي","Primeira Liga"],["BSA","الدوري البرازيلي","Brasileirão"],["ELC","التشامبيونشيب","Championship"]];

export function useJson<T = any>(url: string | null) {
  const [s, setS] = useState<{ data: T | null; bad: boolean; loading: boolean }>({ data: null, bad: false, loading: !!url });
  useEffect(() => {
    if (!url) { setS({ data: null, bad: false, loading: false }); return; }
    let live = true; setS(x => ({ ...x, loading: true, bad: false }));
    fetch(url).then(r => { if (!r.ok) throw 0; return r.json(); })
      .then(d => live && setS({ data: d, bad: false, loading: false })).catch(() => live && setS({ data: null, bad: true, loading: false }));
    return () => { live = false; };
  }, [url]);
  return s;
}

export function LeaguePick({ value, onChange, ar }: { value: string; onChange: (v: string) => void; ar: boolean }) {
  return (<select value={value} onChange={e => onChange(e.target.value)} aria-label={ar ? "البطولة" : "Competition"} className="surface bg-transparent px-3 text-sm">
    {COMPS.map(([c, a, e]) => <option key={c} value={c}>{ar ? a : e}</option>)}</select>);
}

export const Loading = () => <div className="skeleton" aria-hidden="true" />;
export const Fail = ({ ar }: { ar: boolean }) => <p className="surface p-4 text-sm">{ar ? "تعذر تحميل البيانات. أعد المحاولة." : "Couldn't load data. Try again."}</p>;

const GROUPS: [string, string, string][] = [["GK","حراس المرمى","Goalkeepers"],["DEF","الدفاع","Defenders"],["MID","الوسط","Midfielders"],["FWD","الهجوم","Attackers"]];
const groupOf = (p: string) => /keeper/i.test(p) ? "GK" : /back|defen/i.test(p) ? "DEF" : /midfield/i.test(p) ? "MID" : "FWD";
const ageOf = (d: string | null) => d ? Math.floor((Date.now() - new Date(d).getTime()) / 31557600000) : null;

export function TeamsPanel({ league, setLeague, ar, tn }: { league: string; setLeague: (v: string) => void; ar: boolean; tn: (n: string) => string }) {
  const [sel, setSel] = useState<number | null>(null);
  useEffect(() => setSel(null), [league]);
  const teams = useJson<any>(`/api/teams?league=${league}`);
  const team = useJson<any>(sel ? `/api/team?id=${sel}` : null);
  return (<section className="mt-6">
    <div className="flex flex-wrap items-center gap-2"><h2 className="text-2xl font-black">{ar ? "الفرق واللاعبون" : "Teams and players"}</h2><LeaguePick value={league} onChange={setLeague} ar={ar} /></div>
    {!sel && <>
      {teams.loading ? <Loading /> : teams.bad ? <Fail ar={ar} /> :
        <ul className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(min(100%,11rem),1fr))] gap-2">
          {teams.data?.teams.map((t: any) => <li key={t.id}><button onClick={() => setSel(t.id)} className="surface flex w-full items-center gap-2 px-3 py-2 text-start text-sm">
            <img src={t.crest} alt="" loading="lazy" className="h-7 w-7 shrink-0 object-contain" /><span className="min-w-0 break-words">{tn(t.name)}</span></button></li>)}
        </ul>}
    </>}
    {sel && <div className="mt-3">
      <button onClick={() => setSel(null)} className="surface px-3 text-sm">{ar ? "← كل الفرق" : "← All teams"}</button>
      {team.loading ? <Loading /> : team.bad || !team.data ? <Fail ar={ar} /> : <>
        <div className="mt-4 flex items-center gap-3"><img src={team.data.crest} alt="" className="h-12 w-12 object-contain" />
          <div><h3 className="text-lg font-bold">{tn(team.data.name)}</h3>
            <p className="text-xs opacity-70">{[team.data.venue, team.data.founded && (ar ? `تأسس ${team.data.founded}` : `Founded ${team.data.founded}`), team.data.coach && (ar ? `المدرب: ${team.data.coach}` : `Coach: ${team.data.coach}`)].filter(Boolean).join(" · ")}</p></div></div>
        {GROUPS.map(([k, a, e]) => { const rows = team.data.squad.filter((p: any) => groupOf(p.position) === k).sort((x: any, y: any) => (x.number ?? 99) - (y.number ?? 99));
          return rows.length ? <div key={k} className="mt-4"><h3 className="text-sm font-bold opacity-80">{ar ? a : e}</h3>
            <ul className="surface mt-2 divide-y divide-white/10 text-sm">{rows.map((p: any) => <li key={p.name + p.dob} className="flex items-center gap-3 p-3">
              <span className="w-7 shrink-0 text-center tabular-nums opacity-60">{p.number ?? "–"}</span>
              <span className="min-w-0 flex-1 break-words">{p.name}<span className="block text-xs opacity-60">{p.nationality}{ageOf(p.dob) !== null && ` · ${ageOf(p.dob)}${ar ? " سنة" : "y"}`}</span></span></li>)}</ul></div> : null; })}
        {team.data.squad.length === 0 && <p className="mt-3 text-sm opacity-70">{ar ? "قائمة اللاعبين غير متوفرة لهذا الفريق." : "No squad data for this team."}</p>}
      </>}
    </div>}
    <p className="mt-4 text-xs opacity-60">{ar ? "سعر الانتقال والأندية السابقة للاعب غير متوفرة من مصدر البيانات الحالي." : "Transfer fees and previous clubs are not provided by the current data source."}</p>
  </section>);
}

export function WinnersPanel({ league, setLeague, ar, tn }: { league: string; setLeague: (v: string) => void; ar: boolean; tn: (n: string) => string }) {
  const w = useJson<any>(`/api/winners?league=${league}`);
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(null), [league]);
  const list: any[] = w.data?.winners ?? [], cur = list.find(x => x.year === year) ?? list[0] ?? null;
  const d = useJson<any>(cur ? `/api/winner-detail?league=${league}&year=${cur.year}` : null);
  const i = cur ? list.indexOf(cur) : -1, step = (k: number) => list[i + k] && setYear(list[i + k].year);
  const L = (a: string, e: string) => ar ? a : e;
  const fin = d.data?.final, f = (n: string) => tn(n);
  return (<section className="mt-4">
    <div className="flex flex-wrap items-center gap-2">{w.data?.competition?.emblem && <img src={w.data.competition.emblem} alt="" className="h-9 w-9 object-contain" />}<h2 className="text-2xl font-black">{w.data?.competition?.name ?? L("الفائزون بالبطولات", "Winners")}</h2><LeaguePick value={league} onChange={setLeague} ar={ar} /></div>
    {w.loading ? <Loading /> : w.bad ? <Fail ar={ar} /> : !cur ? <p className="mt-3 text-sm opacity-70">{L("ماكو فائزين مسجّلين من 1990 بهذا المصدر.", "No winners since 1990 in this source.")}</p> : <>
      <div className="timeline mt-4" role="listbox" aria-label={L("السنة", "Year")}>{list.map(x => <button key={x.year} role="option" aria-selected={x.year === cur.year} onClick={() => setYear(x.year)} className={x.year === cur.year ? "is-on" : ""}><i aria-hidden="true" /><span>{x.season}</span></button>)}</div>
      <div className="surface mt-3 p-4"><div className="flex items-center justify-between gap-2"><button onClick={() => step(1)} disabled={!list[i + 1]} aria-label={L("الأقدم", "Older")} className="surface px-3">‹</button>
        <b className="tabular-nums">{cur.season}</b><button onClick={() => step(-1)} disabled={!list[i - 1]} aria-label={L("الأحدث", "Newer")} className="surface px-3">›</button></div>
        <div className="mt-4 flex items-center gap-3"><img src={cur.crest} alt="" className="h-14 w-14 object-contain" /><div><p className="text-xs opacity-60">{L("البطل", "Champion")}</p><p className="text-xl font-bold">{f(cur.name)}</p></div></div>
        {d.loading ? <Loading /> : d.data?.runnerUp ? <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-3"><img src={d.data.runnerUp.crest} alt="" className="h-9 w-9 object-contain" /><div><p className="text-xs opacity-60">{L("الوصيف", "Runner-up")}</p><p className="font-semibold">{f(d.data.runnerUp.name)}</p></div></div>
          : <p className="mt-4 border-t border-white/10 pt-3 text-xs opacity-60">{L("الوصيف والنهائي غير متوفرين لهذا الموسم بالخطة الحالية.", "Runner-up and final are not available for this season in the current plan.")}</p>}
        {fin && <p className="mt-3 text-sm tabular-nums"><span className="opacity-60">{L("النهائي: ", "Final: ")}</span>{f(fin.home)} {fin.score[0] ?? "–"} - {fin.score[1] ?? "–"} {f(fin.away)}{fin.pens && ` (${L("ركلات", "pens")} ${fin.pens[0]}-${fin.pens[1]})`}
          <span className="block text-xs opacity-60">{new Date(fin.date).toLocaleDateString(ar ? "ar-IQ" : "en-GB", { year: "numeric", month: "long", day: "numeric" })}</span></p>}
      </div></>}
    <p className="mt-3 text-xs opacity-60">{L("البيانات من football-data.org وتغطي ما يعيده المصدر من 1990. الموسم غير المكتمل لا يُعرض فائزه.", "Data from football-data.org, covering what the source returns from 1990. A season in progress shows no winner yet.")}</p>
  </section>);
}

export function MatchInfo({ id, ar, tn }: { id: number; ar: boolean; tn: (n: string) => string }) {
  const [open, setOpen] = useState(false);
  const d = useJson<any>(open ? `/api/match?id=${id}` : null);
  const side = (s: any) => <div key={s.name} className="min-w-0"><h3 className="text-sm font-bold">{tn(s.name)}{s.formation && ` · ${s.formation}`}</h3>
    <ul className="mt-1 space-y-1">{s.lineup.map((p: any) => <li key={p.name}><span className="inline-block w-7 tabular-nums opacity-60">{p.number ?? "–"}</span>{p.name}</li>)}</ul></div>;
  return (<div className="mt-3 text-xs">
    <button onClick={() => setOpen(!open)} aria-expanded={open} className="surface w-full px-3 text-start opacity-80">{open ? "▲" : "▼"} {ar ? "تفاصيل المباراة" : "Match details"}</button>
    {open && <div className="mt-2">
      {d.loading ? <Loading /> : d.bad || !d.data ? <Fail ar={ar} /> : <>
        <dl className="grid gap-1">
          <div><dt className="inline opacity-60">{ar ? "الملعب: " : "Stadium: "}</dt><dd className="inline">{d.data.venue ?? (ar ? "غير متوفر" : "n/a")}</dd></div>
          <div><dt className="inline opacity-60">{ar ? "الحكم: " : "Referee: "}</dt><dd className="inline">{d.data.referees.length ? d.data.referees.map((r: any) => r.name).join("، ") : (ar ? "غير متوفر" : "n/a")}</dd></div>
          {d.data.attendance && <div><dt className="inline opacity-60">{ar ? "الحضور: " : "Attendance: "}</dt><dd className="inline">{d.data.attendance}</dd></div>}
        </dl>
        <h3 className="mb-1 mt-3 text-sm font-bold">{ar ? "التشكيلة الأساسية" : "Starting line-up"}</h3>
        {d.data.home.lineup.length ? <div className="grid grid-cols-2 gap-3">{[d.data.home, d.data.away].map(side)}</div>
          : <p className="opacity-70">{ar ? "التشكيلة غير متوفرة بالخطة الحالية." : "Line-ups are not included in the current plan."}</p>}
      </>}
    </div>}
  </div>);
}
