"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function LandingPage() {
  const [lang, setLang] = useState<"AR" | "EN">("AR");
  const isAR = lang === "AR";

  return (
    <div
      dir={isAR ? "rtl" : "ltr"}
      className="relative min-h-screen w-full overflow-hidden bg-[#050508] text-white selection:bg-purple-600/40"
    >
      {/* خلفية الصورة + التدرج الأسود والبنفسجي */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/mbappe.jpg"
          alt="Kylian Mbappé"
          className="h-full w-full object-cover object-top opacity-75 sm:object-center"
        />
        {/* توهج بنفسجي ناعم */}
        <div className="absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-700/30 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-fuchsia-900/25 blur-[110px]" />
        {/* تدرج داكن لقراءة أوضح للنص */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070510]/85 via-[#090612]/55 to-[#050508]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-[#050508]/60" />
      </div>

      {/* الشريط العلوي */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-8">
        {/* الشعار */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-500/40 bg-purple-950/60 text-xs font-black tracking-tighter text-purple-200 shadow-[0_0_20px_rgba(147,51,234,0.35)]">
            24H
          </div>
          <span className="text-xl font-black tracking-wide text-white">
            24<span className="text-purple-400">HOURS</span>
          </span>
        </div>

        {/* الأزرار العلوية */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* تبديل اللغة */}
          <div className="flex items-center rounded-full border border-white/10 bg-black/50 p-1 backdrop-blur-md">
            <button
              onClick={() => setLang("AR")}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                isAR
                  ? "bg-purple-600 text-white shadow-[0_0_12px_rgba(147,51,234,0.6)]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              AR
            </button>
            <button
              onClick={() => setLang("EN")}
              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                !isAR
                  ? "bg-purple-600 text-white shadow-[0_0_12px_rgba(147,51,234,0.6)]"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              EN
            </button>
          </div>

          {/* زر دخول المنصة */}
          <Link
            href="/login"
            className="rounded-full bg-gradient-to-l from-purple-600 to-fuchsia-600 px-4 py-2 text-xs font-bold text-white shadow-[0_0_22px_rgba(168,85,247,0.45)] transition hover:scale-[1.03] hover:brightness-110 sm:px-5 sm:text-sm"
          >
            {isAR ? "ادخل المنصة" : "Enter Platform"}
          </Link>
        </div>
      </header>

      {/* المحتوى الرئيسي */}
      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-88px)] max-w-6xl flex-col justify-end px-5 pb-10 pt-24 sm:px-8 sm:pb-14">
        <div className="max-w-xl">
          {/* وسم علوي */}
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-500/35 bg-purple-950/50 px-3.5 py-1 text-xs font-semibold text-purple-300 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
            {isAR ? "بوابة كرة القدم" : "Football Gateway"}
          </span>

          {/* العنوان الرئيسي */}
          <h1 className="text-4xl font-black leading-[1.18] tracking-tight text-white sm:text-6xl">
            {isAR ? (
              <>
                ليلة المباراة تبدأ من{" "}
                <span className="bg-gradient-to-l from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                  هنا
                </span>
              </>
            ) : (
              <>
                Match Night Starts{" "}
                <span className="bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                  Here
                </span>
              </>
            )}
          </h1>

          {/* الوصف */}
          <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
            {isAR
              ? "نتائج مباشرة وتحليلات حقيقية وكل ما تحتاجه عن اللعبة في مكان واحد."
              : "Live scores, real analytics, and everything you need about the game in one place."}
          </p>

          {/* زر الإجراء الرئيسي */}
          <div className="mt-7">
            <Link
              href="/matches"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-purple-600 via-violet-600 to-fuchsia-600 px-7 py-3.5 text-sm font-bold text-white shadow-[0_0_30px_rgba(147,51,234,0.5)] transition hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(168,85,247,0.7)]"
            >
              <span>{isAR ? "ادخل ليلة المباراة" : "Enter Match Night"}</span>
              <span aria-hidden="true">{isAR ? "←" : "→"}</span>
            </Link>
          </div>

          {/* بطاقات الإحصائيات */}
          <div className="mt-8 grid max-w-md grid-cols-2 gap-3">
            <div className="rounded-2xl border border-purple-500/20 bg-black/55 p-4 backdrop-blur-md">
              <div className="text-xs text-zinc-400">
                {isAR ? "السرعة" : "Top Speed"}
              </div>
              <div className="mt-1.5 text-xl font-bold text-white">—</div>
            </div>
            <div className="rounded-2xl border border-purple-500/20 bg-black/55 p-4 backdrop-blur-md">
              <div className="text-xs text-zinc-400">
                {isAR ? "المساهمة بالأهداف" : "Goal Contributions"}
              </div>
              <div className="mt-1.5 text-xl font-bold text-white">—</div>
            </div>
          </div>

          {/* بطاقة المباراة القادمة */}
          <div className="mt-3 max-w-md rounded-2xl border border-amber-500/40 bg-black/65 p-4 backdrop-blur-md shadow-[0_0_25px_rgba(245,158,11,0.08)]">
            <div className="flex items-center gap-2 text-xs font-medium text-amber-400">
              <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
              {isAR ? "المباراة القادمة" : "Upcoming Match"}
            </div>
            <div className="mt-1.5 text-sm font-bold text-white sm:text-base">
              {isAR ? "رايو فاليكانو – Málaga • ٠٤:٠٠ م" : "Rayo Vallecano – Málaga • 04:00 PM"}
            </div>
          </div>
        </div>

        {/* مؤشر التمرير */}
        <div className="mt-8 text-center text-xs text-zinc-500">
          {isAR ? "مرّر للأسفل" : "Scroll down"}
        </div>
      </main>
    </div>
  );
}
