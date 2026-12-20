"use client";

import React, { useMemo, useState } from "react";

type MatchStatus = "LIVE" | "UPCOMING" | "FINISHED";

type Match = {
  id: number;
  competition: string;
  home: string;
  away: string;
  homeCode: string;
  awayCode: string;
  homeScore?: number;
  awayScore?: number;
  time: string;
  status: MatchStatus;
  minute?: string;
  dateLabel: string;
};

const demoMatches: Match[] = [
  {
    id: 1,
    competition: "UEFA Champions League",
    home: "Real Madrid",
    away: "Manchester City",
    homeCode: "RMA",
    awayCode: "MCI",
    homeScore: 2,
    awayScore: 1,
    time: "09:00 PM",
    status: "LIVE",
    minute: "67'",
    dateLabel: "TODAY",
  },
  {
    id: 2,
    competition: "Premier League",
    home: "Arsenal",
    away: "Liverpool",
    homeCode: "ARS",
    awayCode: "LIV",
    time: "10:00 PM",
    status: "UPCOMING",
    dateLabel: "TODAY",
  },
  {
    id: 3,
    competition: "La Liga",
    home: "Barcelona",
    away: "Atlético Madrid",
    homeCode: "BAR",
    awayCode: "ATM",
    homeScore: 1,
    awayScore: 1,
    time: "FT",
    status: "FINISHED",
    dateLabel: "TODAY",
  },
];

const filters = ["ALL", "LIVE", "UPCOMING", "RESULTS"] as const;
type Filter = (typeof filters)[number];

export default function MatchCenterPage() {
  const [filter, setFilter] = useState<Filter>("ALL");
  const [selectedMatch, setSelectedMatch] = useState<number | null>(1);
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState<"EN" | "AR">("EN");

  const isArabic = language === "AR";

  const visibleMatches = useMemo(() => {
    return demoMatches.filter((match) => {
      const matchesFilter =
        filter === "ALL" ||
        (filter === "RESULTS" ? match.status === "FINISHED" : match.status === filter);
      const query = search.trim().toLowerCase();
      const matchesSearch =
        !query ||
        `${match.home} ${match.away} ${match.competition}`.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });
  }, [filter, search]);

  const selected = demoMatches.find((match) => match.id === selectedMatch);

  const labels: Record<Filter, string> = {
    ALL: isArabic ? "الكل" : "All matches",
    LIVE: "LIVE",
    UPCOMING: isArabic ? "القادمة" : "Upcoming",
    RESULTS: isArabic ? "النتائج" : "Results",
  };

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen overflow-hidden bg-[#08060D] text-white"
    >
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-48 left-1/3 h-[30rem] w-[30rem] rounded-full bg-purple-700/20 blur-[130px]" />
        <div className="absolute right-[-10rem] top-[35rem] h-[28rem] w-[28rem] rounded-full bg-fuchsia-800/10 blur-[130px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(112,39,217,0.10),transparent_48%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between border-b border-white/[0.07] py-5">
          <a href="/" className="flex items-center gap-3" aria-label="24HOURS home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/30 bg-gradient-to-br from-[#291044] to-[#100A18] text-xs font-black text-purple-200 shadow-[0_0_24px_rgba(112,39,217,.22)]">
              24H
            </span>
            <span className="text-lg font-black tracking-[0.12em]">
              24<span className="text-[#B45CFF]">HOURS</span>
            </span>
          </a>

          <div className="flex items-center gap-2">
            <span className="hidden text-[10px] font-semibold tracking-[0.24em] text-zinc-500 sm:block">
              THE GAME NEVER STOPS
            </span>
            <button
              onClick={() => setLanguage(isArabic ? "EN" : "AR")}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-bold text-zinc-300 transition hover:border-purple-400/50 hover:text-white"
            >
              {language === "EN" ? "العربية" : "EN"}
            </button>
          </div>
        </header>

        <section className="pb-8 pt-10 sm:pb-10 sm:pt-14">
          <div className="mb-4 flex items-center gap-2 text-[10px] font-bold tracking-[0.28em] text-[#B45CFF]">
            <span className="h-px w-7 bg-[#B45CFF]" />
            24HOURS / FOOTBALL
          </div>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="text-4xl font-black tracking-[-0.05em] sm:text-6xl">
                MATCH <span className="bg-gradient-to-r from-[#B45CFF] to-[#7027D9] bg-clip-text text-transparent">CENTER</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
                {isArabic
                  ? "كل تفاصيل اللعبة في مكان واحد. تابع المباريات والنتائج والأحداث."
                  : "Every moment, every score, every story — all in one place."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="rounded-2xl border border-purple-400/20 bg-[#160B28]/70 px-4 py-3">
                <div className="text-[10px] font-semibold tracking-widest text-zinc-500">MATCHES</div>
                <div className="mt-1 text-xl font-black">03</div>
              </div>
              <div className="rounded-2xl border border-purple-400/20 bg-[#160B28]/70 px-4 py-3">
                <div className="text-[10px] font-semibold tracking-widest text-zinc-500">LIVE NOW</div>
                <div className="mt-1 flex items-center gap-2 text-xl font-black">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#B45CFF]" />01
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[1.75rem] border border-white/[0.08] bg-gradient-to-br from-[#160B28]/95 via-[#100A18]/95 to-[#0B0910] p-4 shadow-[0_20px_80px_rgba(0,0,0,.28)] sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-xs font-bold tracking-[0.22em] text-[#B45CFF]">FIXTURES & RESULTS</div>
              <h2 className="mt-1 text-2xl font-extrabold">{isArabic ? "مركز المباريات" : "Matchday overview"}</h2>
            </div>
            <label className="relative block w-full md:max-w-xs">
              <span className="sr-only">Search teams or competitions</span>
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-zinc-500">⌕</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={isArabic ? "ابحث عن فريق أو بطولة..." : "Search teams or competitions..."}
                className="w-full rounded-xl border border-white/10 bg-black/30 py-3 pl-9 pr-4 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/10"
              />
            </label>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 border-b border-white/[0.07] pb-5">
            {filters.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`rounded-full px-4 py-2.5 text-xs font-bold transition ${
                    active
                      ? "bg-gradient-to-r from-[#7027D9] to-[#913BEA] text-white shadow-[0_5px_22px_rgba(112,39,217,.32)]"
                      : "border border-white/10 bg-white/[0.025] text-zinc-400 hover:border-purple-400/40 hover:text-white"
                  }`}
                >
                  {labels[item]}
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[1.05fr_.95fr]">
            <div className="space-y-3">
              {visibleMatches.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/10 px-5 py-12 text-center text-sm text-zinc-500">
                  {isArabic ? "لا توجد مباريات مطابقة للبحث." : "No matches found."}
                </div>
              ) : (
                visibleMatches.map((match) => (
                  <button
                    key={match.id}
                    onClick={() => setSelectedMatch(match.id)}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      selectedMatch === match.id
                        ? "border-purple-400/50 bg-gradient-to-r from-[#291344]/80 to-[#160B28]/80 shadow-[0_0_26px_rgba(112,39,217,.12)]"
                        : "border-white/[0.07] bg-black/20 hover:border-purple-400/30 hover:bg-[#160B28]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="truncate text-[10px] font-semibold tracking-wide text-zinc-500">{match.competition}</span>
                      {match.status === "LIVE" ? (
                        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-fuchsia-500/10 px-2.5 py-1 text-[9px] font-black tracking-wider text-[#D99AFF]">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#B45CFF]" /> LIVE · {match.minute}
                        </span>
                      ) : (
                        <span className="shrink-0 text-[10px] font-bold tracking-wider text-zinc-500">
                          {match.status === "FINISHED" ? "FULL TIME" : match.time}
                        </span>
                      )}
                    </div>
                    <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[9px] font-black text-zinc-300">{match.homeCode}</span>
                        <span className="truncate text-sm font-bold text-white">{match.home}</span>
                      </div>
                      <div className="rounded-lg bg-white/[0.04] px-3 py-2 text-center text-lg font-black tabular-nums">
                        {match.status === "UPCOMING" ? <span className="text-xs text-zinc-500">VS</span> : `${match.homeScore} - ${match.awayScore}`}
                      </div>
                      <div className="flex min-w-0 items-center justify-end gap-2.5">
                        <span className="truncate text-right text-sm font-bold text-white">{match.away}</span>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[9px] font-black text-zinc-300">{match.awayCode}</span>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-[10px] font-semibold text-zinc-500">
                      <span>{match.dateLabel}</span>
                      <span className="text-purple-300">{isArabic ? "عرض التفاصيل" : "VIEW DETAILS"} ↗</span>
                    </div>
                  </button>
                ))
              )}
              <p className="px-1 pt-1 text-[10px] leading-5 text-zinc-600">
                Preview data only. Connect your football API to display verified live fixtures and scores.
              </p>
            </div>

            <aside className="rounded-2xl border border-purple-400/15 bg-gradient-to-b from-[#1A0D2B] to-[#0D0A13] p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold tracking-[0.22em] text-[#B45CFF]">MATCH DETAILS</div>
                  <h3 className="mt-1 text-lg font-extrabold">{isArabic ? "تفاصيل المباراة" : "Match spotlight"}</h3>
                </div>
                <span className="rounded-lg border border-purple-400/20 bg-purple-500/10 px-2.5 py-1 text-[9px] font-bold text-purple-200">PREVIEW</span>
              </div>

              {selected ? (
                <>
                  <div className="mt-6 rounded-2xl border border-white/[0.07] bg-black/25 p-4">
                    <div className="text-center text-[10px] font-semibold text-zinc-500">{selected.competition}</div>
                    <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                      <div className="text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-300/20 bg-purple-500/10 text-[10px] font-black text-purple-200">{selected.homeCode}</div>
                        <div className="mt-2 text-xs font-bold">{selected.home}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-black tabular-nums">
                          {selected.status === "UPCOMING" ? "VS" : `${selected.homeScore} : ${selected.awayScore}`}
                        </div>
                        <div className="mt-1 text-[9px] font-bold tracking-widest text-[#B45CFF]">
                          {selected.status === "LIVE" ? selected.minute : selected.status === "FINISHED" ? "FULL TIME" : selected.time}
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-300/20 bg-purple-500/10 text-[10px] font-black text-purple-200">{selected.awayCode}</div>
                        <div className="mt-2 text-xs font-bold">{selected.away}</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {[
                      { title: "LINEUPS", sub: "Starting XI" },
                      { title: "STATS", sub: "Match data" },
                      { title: "EVENTS", sub: "Timeline" },
                    ].map((item) => (
                      <button
                        key={item.title}
                        onClick={() => alert(`${item.title}: connect match details API to load verified data.`)}
                        className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-2 py-3 text-center transition hover:border-purple-400/40 hover:bg-purple-500/10"
                      >
                        <div className="text-[9px] font-black tracking-wider text-purple-200">{item.title}</div>
                        <div className="mt-1 text-[9px] text-zinc-500">{item.sub}</div>
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 rounded-xl border border-dashed border-purple-400/15 bg-black/15 p-3 text-xs leading-6 text-zinc-500">
                    {isArabic
                      ? "تفاصيل التشكيلة والإحصائيات والأحداث تحتاج ربط مصدر بيانات المباريات."
                      : "Lineups, statistics and event timelines will appear here when the match API is connected."}
                  </div>
                </>
              ) : (
                <div className="py-16 text-center text-sm text-zinc-500">Select a match to see its details.</div>
              )}
            </aside>
          </div>
        </section>

        <footer className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-5 text-[10px] font-semibold tracking-widest text-zinc-600 sm:flex-row">
          <span>© 2026 24HOURS</span>
          <span>THE HOME OF MATCHDAY</span>
        </footer>
      </div>
    </main>
  );
}
