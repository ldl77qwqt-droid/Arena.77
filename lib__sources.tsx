"use client";
// The sources shown at the bottom of the site. "api" = connected or ready data interface, "data" = open dataset, "web" = link only.
type Kind = "api" | "data" | "social" | "web";
const SOURCES: { name: string; url: string; kind: Kind; ar: string; en: string }[] = [
  { name: "football-data.org", url: "https://www.football-data.org", kind: "api", ar: "النتائج والجداول والفرق واللاعبون", en: "Scores, tables, squads and players" },
  { name: "API-Football", url: "https://www.api-football.com", kind: "api", ar: "جاهز ومعطّل حتى يتفعّل الحساب", en: "Ready, inactive until the account is active" },
  { name: "StatsBomb Open Data", url: "https://github.com/statsbomb/open-data", kind: "data", ar: "تحليلات xG والخرائط لمباريات تاريخية", en: "xG and maps for historical matches" },
  { name: "Sportmonks", url: "https://www.sportmonks.com/football-api/free-plan/", kind: "api", ar: "تم فحصه ولم يُربط (تغطية مجانية محدودة)", en: "Evaluated, not connected (limited free coverage)" },
  { name: "Fabrizio Romano (X)", url: "https://x.com/FabrizioRomano", kind: "social", ar: "أخبار الانتقالات (تضمين رسمي)", en: "Transfer news (official embed)" },
  { name: "LiveSportez", url: "https://livesportez.com/", kind: "web", ar: "موقع للاطلاع فقط. لم يُتحقق من وجود API فلا يُستعمل كمصدر بيانات", en: "Website link only. No API verified, so it is not used as a data source" },
];
const ICON: Record<Kind, string> = {
  api: "M8 7 3 12l5 5M16 7l5 5-5 5M14 5l-4 14",
  data: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6",
  social: "M4 4l7.5 9.5M20 4l-7.5 9.5M4 20l7.5-9.5M20 20l-7.5-9.5",
  web: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3",
};
export default function SourcesFooter({ ar }: { ar: boolean }) {
  return (<footer className="sources" aria-label={ar ? "مصادر البيانات" : "Data sources"}>
    <h2 className="sources__title">{ar ? "المصادر" : "Sources"}</h2>
    <ul className="sources__list">{SOURCES.map(s => <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer nofollow" className="sources__item">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICON[s.kind]} /></svg>
      <span><b>{s.name}</b><small>{ar ? s.ar : s.en}</small></span><em>{s.kind === "api" ? "API" : s.kind === "data" ? (ar ? "بيانات" : "Data") : (ar ? "رابط" : "Link")}</em></a></li>)}</ul></footer>);
}
