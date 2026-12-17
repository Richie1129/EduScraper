import Link from "next/link";
import { FiAlertTriangle, FiBookOpen, FiRss } from "react-icons/fi";
import { getPopularTags } from "@/lib/db";

const SITE_LINKS = [
  { href: "/", label: "每日論文精讀" },
  { href: "/research", label: "教育科技研究速報" },
  { href: "/discoveries", label: "每日新聞統整" },
  { href: "/topics", label: "全部主題" },
  { href: "/search", label: "搜尋" },
];

export default async function Footer() {
  const topicLinks = await getPopularTags(6);

  return (
    <footer className="mt-24 border-t border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
      <div className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="mb-4 flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-400 text-orange-950">
                <FiBookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold text-slate-900 dark:text-white">EduInsight</span>
            </Link>
            <p className="text-sm leading-7">
              每天挑 arXiv 技術與科技教育論文，逐篇精讀；也每日彙整全球教育科技與學習科學研究，用繁體中文寫給台灣的研究者與教師。
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold tracking-wider text-slate-900 dark:text-white">網站導覽</h2>
            <ul className="space-y-1">
              {SITE_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-[36px] items-center text-sm transition-colors hover:text-orange-700 dark:hover:text-orange-300">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold tracking-wider text-slate-900 dark:text-white">熱門主題</h2>
            <ul className="space-y-1">
              {topicLinks.map(({ href, label, count }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="flex min-h-[36px] items-center justify-between gap-3 text-sm transition-colors hover:text-orange-700 dark:hover:text-orange-300"
                  >
                    <span>{label}</span>
                    {count > 0 && <span className="text-xs text-slate-500 dark:text-slate-400">{count}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold tracking-wider text-slate-900 dark:text-white">關於內容</h2>
            <ul className="space-y-2 text-sm leading-6">
              <li>論文來源：arXiv；研究速報來源：國際學術期刊與 EdTech 媒體</li>
              <li>每日更新，全部以繁體中文撰寫</li>
              <li className="flex items-start gap-1.5">
                <FiAlertTriangle className="mt-1 shrink-0 text-orange-600 dark:text-orange-300" aria-hidden="true" />
                摘要與精讀中的推論僅供參考，引用前請讀原文
              </li>
              <li className="pt-2">
                <Link
                  href="/api/rss"
                  className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-orange-700 transition-colors hover:text-orange-900 dark:text-orange-300 dark:hover:text-white"
                >
                  <FiRss className="h-4 w-4" aria-hidden="true" />
                  RSS 訂閱
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-8 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          © {new Date().getFullYear()} EduInsight。摘要由大型語言模型協助產生，內容僅供參考。
        </div>
      </div>
    </footer>
  );
}
