"use client";
import { useMemo, useState } from "react";
import { LeaguePick, useJson, Loading, Fail } from "@/lib/panels";

interface P { id: number; n: string; t: string; c: string; nat: string; pos: string; num: number | null; dob: string | null }
const group = (p: string) => /keeper/i.test(p) ? "GK" : /back|defen/i.test(p) ? "DEF" : /midfield/i.test(p) ? "MID" : p ? "FWD" : "";
const GROUPS: [string, string, string][] = [["GK", "حارس مرمى", "Goalkeeper"], ["DEF", "مدافع", "Defender"], ["MID", "وسط", "Midfielder"], ["FWD", "مهاجم", "Attacker"]];
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const age = (d: string | null) => d ? Math.floor((Date.now() - new Date(d).getTime()) / 31557600000) : null;
const NA = (ar: boolean) => <span className="opacity-50">{ar ? "غير متوفر بمصدر البيانات" : "Not provided by the data source"}</span>;

function Profile({ p, ar, tn, back }: { p: P; ar: boolean; tn: (n: string) => string; back: () => void }) {
  const d = useJson<any>(`/api/players/profile?id=${p.id}`), L = (a: string, e: string) => ar ? a : e;
  const x = d.data, st = x?.stats, init = p.n.split(" ").map(w => w[0]).slice(0, 2).join("");
  const Row = ({ k, v }: { k: string; v: React.ReactNode }) => <div className="flex justify-between gap-3 py-2"><dt className="opacity-60">{k}</dt><dd className="min-w-0 break-words text-end">{v}</dd></div>;
  return (<div className="mt-4"><button onClick={back} className="surface px-3 text-sm">{L("← نتائج البحث", "← Results")}</button>
    <div className="mt-4 flex items-center gap-4"><div className="avatar" aria-hidden="true">{init}</div><div className="min-w-0"><h3 className="text-xl font-bold break-words">{x?.name ?? p.n}</h3>
      <p className="flex items-center gap-2 text-sm opacity-70"><img src={p.c} alt="" className="h-5 w-5 object-contain" />{tn(p.t)}</p></div></div>
    {d.loading ? <Loading /> : d.bad || !x ? <Fail ar={ar} /> : <>
      <dl className="surface mt-4 divide-y divide-white/10 px-4 text-sm">
        <Row k={L("الجنسية", "Nationality")} v={x.nationality ?? NA(ar)} /><Row k={L("تاريخ الميلاد", "Date of birth")} v={x.dob ? `${x.dob} (${age(x.dob)} ${L("سنة", "y")})` : NA(ar)} />
        <Row k={L("المركز", "Position")} v={x.position ?? NA(ar)} /><Row k={L("رقم القميص", "Shirt number")} v={x.number ?? NA(ar)} />
        <Row k={L("النادي الحالي", "Current club")} v={x.club ? `${tn(x.club.name)}${x.club.until ? ` · ${L("العقد حتى", "contract until")} ${x.club.until}` : ""}` : NA(ar)} />
        <Row k={L("القيمة السوقية", "Market value")} v={NA(ar)} /><Row k={L("الأندية السابقة والمسيرة", "Previous clubs and career")} v={NA(ar)} /><Row k={L("سجل الانتقالات", "Transfer history")} v={NA(ar)} /></dl>
      <h3 className="mt-5 text-sm font-bold">{L("الإحصاءات", "Statistics")}</h3>
      {st ? <><dl className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(6.5rem,1fr))] gap-2 text-center">{([["المباريات", "Matches", st.matches], ["الدقائق", "Minutes", st.minutes], ["الأهداف", "Goals", st.goals], ["التمريرات الحاسمة", "Assists", st.assists], ["صفراء", "Yellow", st.yellow], ["حمراء", "Red", st.red]] as const).map(([a, e, v]) =>
        <div key={e} className="surface p-3"><dd className="text-xl font-bold tabular-nums">{v ?? "—"}</dd><dt className="text-xs opacity-60">{ar ? a : e}</dt></div>)}</dl>
        <p className="mt-2 text-xs opacity-60">{L("آخر المباريات التي يعيدها المصدر (حتى 100 مباراة)", "Latest matches the source returns (up to 100)")}{st.from && ` · ${st.from} → ${st.to}`}</p></>
        : <p className="mt-2 text-sm">{NA(ar)}</p>}
    </>}</div>);
}

export function PlayerSearch({ league, setLeague, ar, tn }: { league: string; setLeague: (v: string) => void; ar: boolean; tn: (n: string) => string }) {
  const idx = useJson<{ players: P[] }>(`/api/players/index?league=${league}`), L = (a: string, e: string) => ar ? a : e;
  const [q, setQ] = useState(""), [club, setClub] = useState(""), [nat, setNat] = useState(""), [pos, setPos] = useState(""), [num, setNum] = useState(""), [sel, setSel] = useState<P | null>(null), [open, setOpen] = useState(false), [more, setMore] = useState(30);
  const all = useMemo(() => idx.data?.players ?? [], [idx.data]);
  const clubs = useMemo(() => [...new Set(all.map(p => p.t))].sort(), [all]), nats = useMemo(() => [...new Set(all.map(p => p.nat).filter(Boolean))].sort(), [all]);
  const res = useMemo(() => { const nq = norm(q.trim()); return all.filter(p => (!nq || norm(p.n).includes(nq)) && (!club || p.t === club) && (!nat || p.nat === nat) && (!pos || group(p.pos) === pos) && (!num || String(p.num) === num.trim())); }, [all, q, club, nat, pos, num]);
  const sugg = q.trim().length >= 2 ? res.slice(0, 6) : [];
  const pick = (p: P) => { setSel(p); setOpen(false); };
  const sel_ = "surface min-w-0 bg-transparent px-3 text-sm";
  return (<section className="mt-4"><div className="flex flex-wrap items-center gap-2"><h2 className="text-xl font-black">{L("البحث عن لاعب", "Player search")}</h2><LeaguePick value={league} onChange={v => { setLeague(v); setSel(null); }} ar={ar} /></div>
    {idx.loading ? <Loading /> : idx.bad ? <Fail ar={ar} /> : sel ? <Profile p={sel} ar={ar} tn={tn} back={() => setSel(null)} /> : <>
      <div className="relative mt-3"><input type="search" value={q} onChange={e => { setQ(e.target.value); setOpen(true); setMore(30); }} onFocus={() => setOpen(true)} placeholder={L("اسم اللاعب (بالإنكليزية)", "Player name")} aria-label={L("اسم اللاعب", "Player name")} role="combobox" aria-expanded={open && sugg.length > 0} className="surface w-full px-4 text-base" />
        {open && sugg.length > 0 && <ul role="listbox" className="suggest">{sugg.map(p => <li key={p.id}><button role="option" aria-selected="false" onClick={() => pick(p)}><img src={p.c} alt="" className="h-5 w-5 object-contain" /><span className="min-w-0 flex-1 break-words">{p.n}</span><small className="opacity-60">{tn(p.t)}</small></button></li>)}</ul>}</div>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
        <select value={club} onChange={e => { setClub(e.target.value); setMore(30); }} aria-label={L("النادي", "Club")} className={sel_}><option value="">{L("كل الأندية", "All clubs")}</option>{clubs.map(c => <option key={c} value={c}>{tn(c)}</option>)}</select>
        <select value={nat} onChange={e => { setNat(e.target.value); setMore(30); }} aria-label={L("الجنسية", "Nationality")} className={sel_}><option value="">{L("كل الجنسيات", "All nationalities")}</option>{nats.map(c => <option key={c} value={c}>{c}</option>)}</select>
        <select value={pos} onChange={e => { setPos(e.target.value); setMore(30); }} aria-label={L("المركز", "Position")} className={sel_}><option value="">{L("كل المراكز", "All positions")}</option>{GROUPS.map(([k, a, e]) => <option key={k} value={k}>{ar ? a : e}</option>)}</select>
        <input inputMode="numeric" value={num} onChange={e => { setNum(e.target.value.replace(/\D/g, "")); setMore(30); }} placeholder={L("رقم القميص", "Shirt no.")} aria-label={L("رقم القميص", "Shirt number")} className={sel_} /></div>
      <p className="mt-3 text-xs opacity-60">{res.length} {L("لاعب", "players")}</p>
      <ul className="surface mt-2 divide-y divide-white/10 text-sm">{res.slice(0, more).map(p => <li key={p.id}><button onClick={() => pick(p)} className="flex w-full items-center gap-3 p-3 text-start"><img src={p.c} alt="" loading="lazy" className="h-6 w-6 shrink-0 object-contain" />
        <span className="min-w-0 flex-1 break-words">{p.n}<span className="block text-xs opacity-60">{tn(p.t)} · {p.nat}{p.num !== null && ` · #${p.num}`}</span></span></button></li>)}</ul>
      {res.length > more && <button onClick={() => setMore(more + 30)} className="surface mt-2 w-full px-3 text-sm">{L("عرض المزيد", "Show more")}</button>}
      {res.length === 0 && <p className="mt-3 text-sm opacity-70">{L("ماكو نتائج. شوف الفلاتر أو الدوري.", "No results. Check the filters or competition.")}</p>}
      <p className="mt-3 text-xs opacity-60">{L("البحث ضمن فرق البطولة المختارة، من بيانات المصدر مباشرة. رقم القميص يظهر فقط إذا وفّره المصدر.", "Searches the squads of the selected competition, straight from the source. Shirt numbers appear only if the source provides them.")}</p></>}
  </section>);
}
