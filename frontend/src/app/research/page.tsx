import type { Metadata } from "next";
import Link from "next/link";
import { getArticles, getLatestDiscoveryReports, getPopularTags } from "@/lib/db";
import ArticleCard from "@/components/ArticleCard";
import DiscoveryCard from "@/components/DiscoveryCard";
import NewsletterForm from "@/components/NewsletterForm";
import { FiArrowRight, FiCheck, FiInbox, FiX } from "react-icons/fi";

// ISR：每小時重新驗證一次，確保新文章即時呈現
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "研究速報",
  alternates: { canonical: "/research" },
  openGraph: { type: "website", siteName: "EduInsight", locale: "zh_TW", url: "/research" },
  description:
    "每日自動彙整全球最新教育科技、自主學習（SRL）、專題式學習（PBL）研究，以繁體中文 AI 摘要快速呈現核心發現。",
};

const PER_PAGE = 12;

interface HomePageProps {
  searchParams: { page?: string; tag?: string };
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const page = Math.max(1, parseInt(searchParams.page ?? "1"));
  const tag = searchParams.tag?.trim().toLowerCase();

  const [discoveryReports, popularTags, { articles, total }] = await Promise.all([
    getLatestDiscoveryReports(3),
    getPopularTags(8),
    getArticles(page, PER_PAGE, tag),
  ]);
  const totalPages = Math.ceil(total / PER_PAGE);

  return (
    <>
      <section className="bg-slate-100 dark:bg-slate-900">
        <div className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6">
          <p className="text-[13px] font-semibold tracking-[0.06em] text-orange-700 dark:text-orange-300">研究速報 · 每小時更新</p>
          <h1 className="mt-3 text-[clamp(30px,4.6vw,48px)] font-bold leading-[1.2] tracking-tight text-slate-900 dark:text-white">
            教育科技研究速報
          </h1>
          <p className="mt-4 max-w-[720px] text-[17px] leading-8 text-slate-600 dark:text-slate-300">
            自動彙整全球學術期刊與教育科技媒體，用繁體中文摘要呈現自主學習（SRL）、專題式學習（PBL）與 EdTech 的最新研究。
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6">
      {discoveryReports.length > 0 && (
        <section aria-labelledby="discoveries-heading" className="mb-14">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="discoveries-heading" className="text-2xl font-bold text-slate-900 dark:text-white sm:text-[28px]">
                每日新聞統整
              </h2>
              <p className="mt-2 max-w-2xl text-[15px] leading-7 text-slate-600 dark:text-slate-300">
                多來源搜尋後寫成附引用的統整報導，每一句都能回溯到原始新聞。
              </p>
            </div>
            <Link
              href="/discoveries"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-300"
            >
              查看全部統整
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {discoveryReports.map((report) => (
              <DiscoveryCard key={report.id} report={report} />
            ))}
          </div>
        </section>
      )}

      <h2 className="mb-5 text-2xl font-bold text-slate-900 dark:text-white sm:text-[28px]">最新研究摘要</h2>
      {/* 標籤篩選列 */}
      <div className="mb-8 flex flex-wrap gap-2">
        {popularTags.map(({ value, label }) => (
            <Link
              key={value}
              href={tag === value ? "/research" : `/research?tag=${encodeURIComponent(value)}`}
              aria-current={tag === value ? "true" : undefined}
              className={`inline-flex min-h-[44px] items-center gap-1 px-4 rounded-full text-sm font-medium transition-colors ${
                tag === value
                  ? "bg-orange-200 text-orange-950 dark:bg-orange-300 dark:text-orange-950"
                  : "border border-slate-300 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
              }`}
            >
              {tag === value && <FiCheck className="h-4 w-4" aria-hidden="true" />}
              {label}
            </Link>
          ))}
        <Link
          href="/topics"
          className="inline-flex min-h-[44px] items-center px-4 rounded-full text-sm font-medium border border-slate-300 bg-white text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
        >
          查看全部主題
        </Link>
        {tag && (
          <Link
            href="/research"
            className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-slate-300 bg-slate-100 px-4 text-sm font-medium text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <FiX className="w-3.5 h-3.5" aria-hidden="true" /> 清除篩選
          </Link>
        )}
      </div>

      {/* 文章列表 */}
      {articles.length > 0 ? (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          {/* 分頁 */}
          {totalPages > 1 && (
            <nav
              aria-label="分頁導覽"
              className="mt-12 flex justify-center gap-2 flex-wrap"
            >
              {page > 1 && (
                <Link
                  href={`?page=${page - 1}${tag ? `&tag=${tag}` : ""}`}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  ← 上一頁
                </Link>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={`?page=${p}${tag ? `&tag=${tag}` : ""}`}
                  aria-current={p === page ? "page" : undefined}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                    p === page
                      ? "bg-orange-200 text-orange-950 dark:bg-orange-300 dark:text-orange-950"
                      : "border border-slate-300 bg-white text-slate-700 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  }`}
                >
                  {p}
                </Link>
              ))}
              {page < totalPages && (
                <Link
                  href={`?page=${page + 1}${tag ? `&tag=${tag}` : ""}`}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  下一頁 →
                </Link>
              )}
            </nav>
          )}
        </>
      ) : (
        <div className="text-center py-24">
          <FiInbox className="mx-auto mb-4 h-16 w-16 text-slate-300 dark:text-slate-700" aria-hidden="true" />
          <p className="text-lg text-slate-600 dark:text-slate-300">
            {tag ? `目前沒有標籤「${tag}」的文章。` : "暫無文章，請稍後再回來。"}
          </p>
          {tag && (
            <Link
              href="/research"
              className="mt-4 inline-block text-sm text-blue-600 hover:underline dark:text-blue-300"
            >
              查看所有文章 →
            </Link>
          )}
        </div>
      )}

      {/* 電子報 */}
      <div className="mt-16">
        <NewsletterForm />
      </div>
      </div>
    </>
  );
}
