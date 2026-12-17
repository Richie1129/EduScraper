import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import PapersBrowser from "@/components/PapersBrowser";
import { getPapers } from "@/lib/papers";

export const metadata: Metadata = {
  title: "EduInsight｜每日論文精讀",
  description:
    "每天從 arXiv 挑技術論文 5 篇（大公司優先）與科技教育論文 5 篇，附發表日期、一句話重點與逐段精讀。",
};

export default function HomePage() {
  const papers = getPapers();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="mb-10 rounded-[28px] bg-orange-400 px-6 py-10 text-orange-950 sm:px-10">
        <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">每日論文精讀</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">
          每天從 arXiv 挑技術論文 5 篇（大公司優先）與科技教育論文 5 篇。每篇都有發表日期、一句話重點，以及照三輪讀法寫的精讀頁：三個判斷、逐表拆解、對不上的地方、重做計畫、教授會問的題目與全文中英對照。
        </p>
        <Link href="/research" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4">
          想看教育研究速報與新聞統整，請到研究速報 <FiArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>
      <PapersBrowser papers={papers} />
      <p className="mt-12 text-sm text-slate-500 dark:text-slate-400">
        資料來源：arXiv。發表日期為 arXiv 第一版的提交日。精讀頁中的推論與重算為精讀者所作，不代表原作者觀點。
      </p>
    </div>
  );
}
