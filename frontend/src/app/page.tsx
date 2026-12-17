import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight, FiBookOpen } from "react-icons/fi";
import PapersBrowser from "@/components/PapersBrowser";
import { getPapers, SITE_URL } from "@/lib/papers";

export const metadata: Metadata = {
  title: { absolute: "每日 arXiv 論文精讀｜技術與科技教育各 5 篇｜EduInsight" },
  description:
    "每天挑 arXiv 技術論文 5 篇（大公司優先）與科技教育論文 5 篇，附發表日期、一句話重點，並照三輪讀法逐篇寫精讀與全文中英對照。",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "EduInsight",
    locale: "zh_TW",
    title: "每日 arXiv 論文精讀｜EduInsight",
    description: "每天技術與科技教育論文各 5 篇，附發表日期、一句話重點與三輪精讀。",
  },
};

const READ_PARTS = [
  { k: "三個判斷", v: "站得住、要打折、還不確定，每句都標出處：論文、從表算的、推論。" },
  { k: "逐表拆解", v: "每張表重算一次，數字對不上就寫出來。" },
  { k: "對不上的地方", v: "摘要與正文、表與文字之間的落差，以及作者沒做的對照。" },
  { k: "重做與自測", v: "四週重做計畫、教授會問的 8 題、一分鐘講稿、全文中英對照。" },
];

export default function HomePage() {
  const papers = getPapers();
  const latestDay = papers[0]?.day ?? "";
  const today = papers.filter((p) => p.day === latestDay);
  const readPapers = papers.filter((p) => p.read);
  const tech = today.filter((p) => p.cat === "技術").length;
  const edu = today.filter((p) => p.cat === "科技教育").length;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "每日 arXiv 論文精讀",
    url: SITE_URL,
    inLanguage: "zh-Hant-TW",
    dateModified: latestDay,
    mainEntity: {
      "@type": "ItemList",
      name: `${latestDay} 收錄的論文`,
      numberOfItems: today.length,
      itemListElement: today.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.zh_title ?? p.title,
        url: p.read ? `${SITE_URL}${p.read}` : `https://arxiv.org/abs/${p.id}`,
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="mx-auto max-w-[1160px] px-4 pt-6 sm:px-6 sm:pt-8">
        <div className="rounded-[28px] bg-orange-100 px-6 py-12 text-slate-900 dark:bg-slate-900 dark:text-white sm:px-10 sm:py-14">
          <p className="text-[13px] font-semibold tracking-[0.06em] text-orange-800 dark:text-orange-300">
            每日 arXiv 論文 · 最新收錄 {latestDay}
          </p>
          <h1 className="mt-3 text-[clamp(32px,5vw,52px)] font-bold leading-[1.2] tracking-tight">每日論文精讀</h1>
          <p className="mt-4 max-w-[40em] text-[17px] leading-8 text-slate-700 dark:text-slate-300">
            每天從 arXiv 挑技術論文 5 篇（大公司優先）和科技教育論文 5 篇。每篇附發表日期與一句話重點；值得細讀的，照三輪讀法寫成精讀頁。
          </p>

          <dl className="mt-8 grid max-w-[720px] grid-cols-3 gap-3">
            {[
              ["最新收錄", `${today.length} 篇`],
              ["技術／教育", `${tech}／${edu}`],
              ["已完成精讀", `${readPapers.length} 篇`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-white/70 px-4 py-3 text-slate-900 ring-1 ring-orange-200/70 dark:bg-slate-950/50 dark:text-white dark:ring-slate-700">
                <dt className="text-xs font-medium text-slate-600 dark:text-slate-300">{k}</dt>
                <dd className="mt-1 text-2xl font-bold tabular-nums sm:text-3xl">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {readPapers.length > 0 && (
        <section aria-labelledby="latest-read" className="">
          <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6">
            <h2 id="latest-read" className="text-2xl font-bold text-slate-900 dark:text-white sm:text-[28px]">
              最新精讀
            </h2>
            <div className="mt-6 grid gap-5 lg:grid-cols-[1.618fr_1fr]">
              {readPapers.slice(0, 1).map((p) => (
                <Link
                  key={p.id}
                  href={p.read}
                  className="group flex flex-col justify-between rounded-3xl bg-white p-7 text-slate-900 ring-1 ring-slate-200 shadow-[0_1px_2px_rgba(66,39,1,0.04),0_10px_28px_-18px_rgba(66,39,1,0.22)] transition-transform hover:-translate-y-0.5 dark:bg-slate-900 dark:text-white dark:shadow-none dark:ring-slate-700 sm:p-8"
                >
                  <div>
                    <p className="text-[13px] font-semibold text-orange-700 dark:text-orange-300">
                      {p.cat} · 發表 {p.pub}
                      {p.venue ? ` · ${p.venue}` : ""}
                    </p>
                    <p className="mt-3 text-[22px] font-bold leading-snug sm:text-[26px]">{p.zh_title ?? p.title}</p>
                    <p className="mt-3 text-sm italic leading-6 text-slate-500 dark:text-slate-400">{p.title}</p>
                    {p.gist && <p className="mt-5 max-w-[42em] text-[15px] leading-7 text-slate-700 dark:text-slate-300">{p.gist}</p>}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 self-start rounded-full bg-orange-400 px-5 py-2.5 text-sm font-bold text-orange-950">
                    <FiBookOpen className="h-4 w-4" aria-hidden="true" />
                    讀完整精讀
                    <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
              <div className="rounded-3xl bg-slate-100 p-7 dark:bg-slate-900/60">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">每篇精讀頁裡有什麼</h3>
                <dl className="mt-4 space-y-4">
                  {READ_PARTS.map(({ k, v }) => (
                    <div key={k} className="border-l-[3px] border-orange-300 pl-3 dark:border-orange-700">
                      <dt className="text-sm font-bold text-slate-900 dark:text-white">{k}</dt>
                      <dd className="mt-0.5 text-sm leading-6 text-slate-600 dark:text-slate-300">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="all-papers" className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="all-papers" className="text-2xl font-bold text-slate-900 dark:text-white sm:text-[28px]">
            所有收錄論文
          </h2>
          <Link
            href="/research"
            className="inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-300"
          >
            教育研究速報與新聞統整在「研究速報」 <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <PapersBrowser papers={papers} />
        <p className="mt-12 text-sm leading-7 text-slate-500 dark:text-slate-400">
          資料來源：arXiv。發表日期為 arXiv 第一版的提交日。精讀頁中的推論與重算為精讀者所作，不代表原作者觀點。
        </p>
      </section>
    </>
  );
}
