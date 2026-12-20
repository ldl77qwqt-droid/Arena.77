"use client";
import { useEffect, useRef, useState } from "react";

// Replace these slots with real values. "—" is shown for anything that is not filled in.
// The hero photo is public/mbappe.jpg (upload it as public__mbappe.jpg). Use only an image you have the rights to.
export const HERO = { name: "Kylian Mbappé", role: "Forward", club: null as string | null, number: null as number | null,
  pace: null as string | null, goalContribution: null as string | null, form: [null, null, null, null, null] as (null | "W" | "D" | "L")[] };
const dash = (v: unknown) => v === null || v === undefined || v === "" ? "—" : String(v);

type Fixture = { id: number; league: string; home: string; away: string; date: string };
type Props = { ar: boolean; setLang: (l: "ar" | "en") => void; tn: (n: string) => string; onEnter: (to?: "analytics") => void };

export default function Landing({ ar, setLang, tn, onEnter }: Props) {
  const box = useRef<HTMLDivElement>(null), art = useRef<HTMLDivElement>(null), copy = useRef<HTMLDivElement>(null);
  const [img, setImg] = useState<"loading" | "ok" | "missing">("loading"), [leaving, setLeaving] = useState(false), [fx, setFx] = useState<Fixture[] | null>(null);
  const L = (a: string, e: string) => ar ? a : e;

  useEffect(() => { const i = new Image(); i.onload = () => setImg("ok"); i.onerror = () => setImg("missing"); i.src = "/mbappe.jpg"; }, []);
  useEffect(() => { // real fixtures from the same cached endpoint the portal uses
    fetch("/api/matches?sport=football&range=today").then(r => r.ok ? r.json() : Promise.reject()).then(j =>
      setFx((j.matches as any[]).filter(m => m.status === "UPCOMING").slice(0, 3).map(m => ({ id: m.id, league: m.league, home: m.home.name, away: m.away.name, date: m.date })))).catch(() => setFx([]));
  }, []);
  useEffect(() => { // reveal on scroll + light parallax (transform and opacity only)
    const root = box.current; if (!root) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { root, threshold: .2 });
    root.querySelectorAll(".lp-reveal").forEach(n => calm ? n.classList.add("in") : io.observe(n));
    let raf = 0; const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const y = Math.min(root.scrollTop, 700);
      if (art.current) art.current.style.transform = `translate3d(0,${y * .12}px,0) scale(${1 + y / 4000})`;
      if (copy.current) { copy.current.style.transform = `translate3d(0,${-y * .08}px,0)`; copy.current.style.opacity = String(1 - y / 900); } }); };
    if (!calm) root.addEventListener("scroll", on, { passive: true });
    return () => { io.disconnect(); root.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);
  const go = (to?: "analytics") => { if (leaving) return; setLeaving(true); setTimeout(() => onEnter(to), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 450); };
  const kick = (iso: string) => new Date(iso).toLocaleTimeString(ar ? "ar-IQ" : "en-GB", { hour: "2-digit", minute: "2-digit" });
  const next = fx?.[0];

  return (<div ref={box} className={`lp${leaving ? " lp--leave" : ""}`} dir={ar ? "rtl" : "ltr"} lang={ar ? "ar" : "en"}>
    <header className="lp-bar"><div className="lp-brand"><img src="/icon-192.png" alt="" width="28" height="28" /><span>24HOURS</span></div>
      <div className="lp-bar__end"><div className="lp-lang" role="group" aria-label="Language">{(["ar", "en"] as const).map(l => <button key={l} aria-pressed={(l === "ar") === ar} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}</div>
        <button className="lp-cta lp-cta--sm" onClick={() => go()}>{L("ادخل المنصة", "Enter Hub")}</button></div></header>

    <section className="lp-hero">
      <div ref={art} className="lp-art" aria-hidden={img === "ok"}>
        {img === "ok" ? <img src="/mbappe.jpg" alt="Kylian Mbappé" className="lp-photo" /> : <div className="lp-slot">{img === "loading" ? "" : "public__mbappe.jpg"}</div>}
        <i className="lp-halftone" /><i className="lp-grain" /><i className="lp-rim lp-rim--blue" /><i className="lp-rim lp-rim--white" /><i className="lp-fade" />
      </div>
      <div ref={copy} className="lp-copy">
        <p className="lp-kicker">{L("بوابة كرة القدم", "Football portal")}</p>
        <h1 className="lp-title">{L("ليلة المباراة تبدأ من هنا", "Matchday starts here.")}</h1>
        <p className="lp-sub">{L("نتائج مباشرة وتحليلات حقيقية وكل ما تحتاجه عن اللعبة في مكان واحد.", "Live scores, real analytics and everything the game offers, in one place.")}</p>
        <button className="lp-cta" onClick={() => go()}>{L("ادخل ليلة المباراة", "Enter Matchday")}<span aria-hidden="true">→</span></button>
        <ul className="lp-pills">
          <li className="lp-pill"><span>{L("السرعة", "Pace")}</span><b>{dash(HERO.pace)}</b></li>
          <li className="lp-pill"><span>{L("المساهمة بالأهداف", "Goal contribution")}</span><b>{dash(HERO.goalContribution)}</b></li>
          <li className="lp-pill lp-pill--gold"><span>{L("المباراة القادمة", "Next fixture")}</span><b>{next ? `${tn(next.home)} – ${tn(next.away)} · ${kick(next.date)}` : "—"}</b></li>
        </ul>
      </div>
      <span className="lp-hint" aria-hidden="true">{L("مرّر للأسفل", "Scroll")}</span>
    </section>

    <section className="lp-beat lp-reveal"><p className="lp-kicker">01</p><h2>{L("الهوية والمستوى", "Identity & form")}</h2>
      <div className="lp-card"><dl className="lp-facts">
        <div><dt>{L("الاسم", "Name")}</dt><dd>{HERO.name}</dd></div><div><dt>{L("المركز", "Position")}</dt><dd>{dash(HERO.role)}</dd></div>
        <div><dt>{L("النادي", "Club")}</dt><dd>{dash(HERO.club)}</dd></div><div><dt>{L("الرقم", "Number")}</dt><dd>{dash(HERO.number)}</dd></div></dl>
        <div className="lp-form" aria-label={L("آخر 5 مباريات", "Last 5 matches")}>{HERO.form.map((f, i) => <span key={i} data-r={f ?? ""}>{f ?? "—"}</span>)}</div></div></section>

    <section className="lp-beat lp-reveal"><p className="lp-kicker">02</p><h2>{L("استعداد ليلة المباراة", "Matchday preview")}</h2>
      <div className="lp-card"><svg viewBox="0 0 120 80" className="lp-pitch" role="img" aria-label="pitch"><g fill="none" stroke="currentColor" strokeWidth=".5"><rect width="120" height="80" /><line x1="60" y1="0" x2="60" y2="80" /><circle cx="60" cy="40" r="9" /><rect y="18" width="18" height="44" /><rect x="102" y="18" width="18" height="44" /></g></svg>
        <ul className="lp-fx">{fx === null ? <li className="lp-skel" /> : fx.length ? fx.map(m => <li key={m.id}><span className="lp-fx__lg">{m.league}</span><span>{tn(m.home)} – {tn(m.away)}</span><time>{kick(m.date)}</time></li>) : <li>{L("ماكو مباريات قادمة اليوم", "No more fixtures today")}</li>}</ul>
        <button className="lp-cta lp-cta--ghost" onClick={() => go("analytics")}>{L("افتح التحليلات المتقدمة", "Open advanced analytics")}</button></div></section>

    <section className="lp-beat lp-beat--end lp-reveal"><p className="lp-kicker">03</p><h2>{L("جاهز؟", "Ready?")}</h2>
      <button className="lp-cta lp-cta--lg" onClick={() => go()}>{L("ادخل المنصة", "Enter the portal")}<span aria-hidden="true">→</span></button></section>
  </div>);
}
