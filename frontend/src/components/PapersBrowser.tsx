"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FiArrowRight, FiBookOpen, FiCheck, FiCpu, FiExternalLink, FiSearch } from "react-icons/fi";
import type { Paper } from "@/lib/papers";

const CATS = ["全部", "技術", "科技教育"] as const;
const REL_DOTS: Record<Paper["rel"], number> = { 高: 3, 中: 2, 低: 1 };

function RelMeter({ rel }: { rel: Paper["rel"] }) {
  const n = REL_DOTS[rel];
  return (
    <span className="inline-flex items-center gap-1.5" title={`與你的研究關聯：${rel}`}>
      <span className="text-slate-500 dark:text-slate-400">研究關聯</span>
      <span className="inline-flex gap-0.5" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <span key={i} className={`h-2 w-2 rounded-full ${i <= n ? "bg-orange-400" : "bg-slate-200 dark:bg-slate-700"}`} />
        ))}
      </span>
      <span className="font-semibold text-slate-700 dark:text-slate-200">{rel}</span>
    </span>
  );
}

export default function PapersBrowser({ papers }: { papers: Paper[] }) {
  const [cat, setCat] = useState<(typeof CATS)[number]>("全部");
  const [day, setDay] = useState("");
  const [q, setQ] = useState("");

  const days = useMemo(() => Array.from(new Set(papers.map((p) => p.day))).sort().reverse(), [papers]);

  const groups = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = papers.filter(
      (p) =>
        (cat === "全部" || p.cat === cat) &&
        (!day || p.day === day) &&
        (!needle || `${p.title} ${p.zh_title ?? ""} ${p.org} ${p.gist}`.toLowerCase().includes(needle))
    );
    const map = new Map<string, Paper[]>();
    list.forEach((p) => map.set(p.day, [...(map.get(p.day) ?? []), p]));
    return { total: list.length, entries: Array.from(map.entries()) };
  }, [papers, cat, day, q]);

  return (
    <div className="mt-6">
      <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white/70 p-3 dark:border-slate-800 dark:bg-slate-900 lg:flex-row lg:items-center">
        <div className="flex rounded-2xl bg-slate-100 p-1 dark:bg-slate-800" role="group" aria-label="依類別篩選">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`min-h-[44px] flex-1 rounded-xl px-4 text-sm font-semibold transition-colors lg:flex-none ${
                cat === c
                  ? "bg-white text-slate-900 shadow-sm ring-1 ring-orange-300 dark:bg-slate-950 dark:text-white dark:ring-orange-700"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              {cat === c && <FiCheck className="mr-1 inline h-4 w-4 align-[-2px]" aria-hidden="true" />}
              {c}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          <span className="shrink-0">收錄日期</span>
          <select
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white lg:w-auto"
          >
            <option value="">全部日期</option>
            {days.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
        <label className="relative flex-1">
          <span className="sr-only">搜尋論文</span>
          <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="搜尋標題、單位、重點"
            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </label>
        <p className="shrink-0 px-2 text-sm text-slate-500 dark:text-slate-400" aria-live="polite">
          共 <b className="text-slate-900 dark:text-white">{groups.total}</b> 篇
        </p>
      </div>

      {groups.entries.length === 0 && <p className="mt-10 text-slate-600 dark:text-slate-300">沒有符合的論文，換個關鍵字或類別試試。</p>}

      {groups.entries.map(([d, list]) => (
        <section key={d} className="mt-10" aria-labelledby={`day-${d}`}>
          <h3 id={`day-${d}`} className="mb-4 flex items-baseline gap-3 text-lg font-bold text-slate-900 dark:text-white">
            {d} 收錄
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{list.length} 篇</span>
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {list.map((p) => {
              const edu = p.cat === "科技教育";
              return (
                <article
                  key={p.id}
                  className="flex flex-col rounded-3xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-[0_14px_34px_-20px_rgba(66,39,1,0.28)] dark:border-slate-800 dark:bg-slate-900 sm:p-6"
                >
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-bold ${
                        edu
                          ? "bg-orange-100 text-orange-800 dark:bg-orange-400/15 dark:text-orange-300"
                          : "bg-slate-100 text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700"
                      }`}
                    >
                      {edu ? <FiBookOpen className="h-3.5 w-3.5" aria-hidden="true" /> : <FiCpu className="h-3.5 w-3.5" aria-hidden="true" />}
                      {p.cat}
                    </span>
                    <time dateTime={p.pub}>發表 {p.pub}</time>
                    <span>{p.arxiv_cat}</span>
                    <RelMeter rel={p.rel} />
                  </div>
                  <h4 className="mt-3 text-[17px] font-bold leading-snug text-slate-900 dark:text-white">
                    {p.read ? (
                      <Link href={p.read} className="hover:text-orange-700 dark:hover:text-orange-300">
                        {p.title}
                      </Link>
                    ) : (
                      p.title
                    )}
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-5 text-slate-500 dark:text-slate-400">{p.org}</p>
                  <p className="mt-3 flex-1 text-[15px] leading-7 text-slate-700 dark:text-slate-200">{p.gist}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4 text-sm dark:border-slate-800">
                    {p.read ? (
                      <Link
                        href={p.read}
                        className="inline-flex min-h-[44px] items-center gap-1 rounded-full bg-orange-400 px-4 font-bold text-orange-950 transition-colors hover:bg-orange-300"
                      >
                        讀精讀頁 <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    ) : (
                      <span className="inline-flex min-h-[44px] items-center rounded-full border border-dashed border-slate-300 px-4 text-slate-500 dark:border-slate-700 dark:text-slate-400">
                        精讀頁製作中
                      </span>
                    )}
                    <a
                      href={`https://arxiv.org/abs/${p.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-300"
                    >
                      arXiv {p.id} <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <span className="ml-auto text-xs text-slate-500 dark:text-slate-400">{p.ver}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
