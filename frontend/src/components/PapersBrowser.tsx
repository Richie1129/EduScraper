"use client";

import { useMemo, useState } from "react";
import { FiArrowRight, FiExternalLink, FiSearch } from "react-icons/fi";
import type { Paper } from "@/lib/papers";

const CATS = ["全部", "技術", "科技教育"] as const;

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
        (!needle || `${p.title} ${p.org} ${p.gist}`.toLowerCase().includes(needle))
    );
    const map = new Map<string, Paper[]>();
    list.forEach((p) => map.set(p.day, [...(map.get(p.day) ?? []), p]));
    return { total: list.length, entries: Array.from(map.entries()) };
  }, [papers, cat, day, q]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-2" role="group" aria-label="類別">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`min-h-[44px] rounded-full border px-4 text-sm font-semibold transition-colors ${
                cat === c
                  ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900"
                  : "border-slate-300 text-slate-700 hover:border-slate-500 dark:border-slate-700 dark:text-slate-200"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          收錄日期
          <select
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-slate-900"
          >
            <option value="">全部日期</option>
            {days.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
        <label className="relative min-w-[220px] flex-1">
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="搜尋標題、單位、重點"
            aria-label="搜尋論文"
            className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm dark:border-slate-700 dark:bg-slate-900"
          />
        </label>
      </div>
      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">共 {groups.total} 篇</p>

      {groups.entries.length === 0 && <p className="mt-8 text-slate-600 dark:text-slate-300">沒有符合的論文。</p>}

      {groups.entries.map(([d, list]) => (
        <section key={d} className="mt-10">
          <h2 className="mb-4 text-xl font-extrabold text-slate-900 dark:text-white">{d} 收錄</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {list.map((p) => (
              <article
                key={p.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-semibold ${
                      p.cat === "科技教育"
                        ? "bg-orange-100 text-orange-800 dark:bg-orange-500/15 dark:text-orange-200"
                        : "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-200"
                    }`}
                  >
                    {p.cat}
                  </span>
                  <span>發表 {p.pub}</span>
                  <span>{p.ver}</span>
                  <span>{p.arxiv_cat}</span>
                  <span>與研究關聯：{p.rel}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900 dark:text-white">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{p.org}</p>
                <p className="mt-3 flex-1 text-[15px] leading-7 text-slate-700 dark:text-slate-200">{p.gist}</p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                  {p.read ? (
                    <a href={p.read} className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline dark:text-blue-300">
                      讀精讀頁 <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-slate-400">精讀頁製作中</span>
                  )}
                  <a
                    href={`https://arxiv.org/abs/${p.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-600 hover:text-blue-600 dark:text-slate-300"
                  >
                    arXiv {p.id} <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
