import Link from "next/link";
import type { DiscoveryReport } from "@/types/discovery";

interface DiscoveryCardProps {
  report: DiscoveryReport;
}

export default function DiscoveryCard({ report }: DiscoveryCardProps) {
  const coverageDate = new Date(report.coverage_date).toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 border-t-4 border-t-orange-400 bg-white p-6 transition-shadow hover:shadow-[0_12px_32px_-16px_rgba(23,20,42,0.35)] dark:border-slate-800 dark:border-t-orange-400 dark:bg-slate-900">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-orange-100 px-2.5 py-0.5 font-bold text-orange-800 dark:bg-orange-400/15 dark:text-orange-300">
          新聞統整
        </span>
        <time dateTime={report.coverage_date} className="font-medium text-slate-500 dark:text-slate-400">
          {coverageDate}
        </time>
      </div>

      <h3 className="text-lg font-bold leading-snug text-slate-900 dark:text-white">
        <Link href={`/discoveries/${report.slug}`} className="hover:text-orange-700 dark:hover:text-orange-300">
          {report.title}
        </Link>
      </h3>

      <p className="mt-3 line-clamp-3 flex-1 text-[15px] leading-7 text-slate-600 dark:text-slate-300">{report.summary}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {report.tags.slice(0, 4).map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <span>{report.topic}</span>
        <span>{report.source_count} 個來源</span>
      </div>
    </article>
  );
}
