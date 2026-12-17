import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import DiscoveryCard from "@/components/DiscoveryCard";
import { getLatestDiscoveryReports } from "@/lib/db";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "每日教育科技新聞統整",
  description:
    "每日將多篇教育科技新聞壓縮成可追溯來源的綜合報導，快速掌握 AI 教育、評量與學習分析趨勢。",
  alternates: {
    canonical: "/discoveries",
  },
  openGraph: { type: "website", siteName: "EduInsight", locale: "zh_TW", url: "/discoveries" },
};

export default async function DiscoveriesPage() {
  const reports = await getLatestDiscoveryReports(24);

  return (
    <>
      <section className="bg-slate-100 dark:bg-slate-900">
        <div className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6">
          <p className="text-[13px] font-semibold tracking-[0.06em] text-orange-700 dark:text-orange-300">新聞統整 · 附引用來源</p>
          <h1 className="mt-3 text-[clamp(30px,4.6vw,48px)] font-black leading-[1.2] tracking-tight text-slate-900 dark:text-white">
            每日教育科技新聞統整
          </h1>
          <p className="mt-4 max-w-[720px] text-[17px] leading-8 text-slate-600 dark:text-slate-300">
            每篇報導先從多個來源搜尋新聞，再寫成句句附註的統整。點文內的 [1] 引用，就能回到原始來源核對。
          </p>
          <Link
            href="/research"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-300"
          >
            <FiArrowLeft className="h-4 w-4" aria-hidden="true" /> 回研究速報
          </Link>
        </div>
      </section>

      <section aria-labelledby="reports-heading" className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6">
        <h2 id="reports-heading" className="mb-6 text-2xl font-black text-slate-900 dark:text-white sm:text-[28px]">
          最新統整
        </h2>
        {reports.length > 0 ? (
          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {reports.map((report) => (
              <DiscoveryCard key={report.id} report={report} />
            ))}
          </div>
        ) : (
          <p className="text-slate-600 dark:text-slate-300">目前還沒有統整報導。</p>
        )}
      </section>
    </>
  );
}
