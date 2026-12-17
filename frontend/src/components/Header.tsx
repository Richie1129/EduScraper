"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FiBookOpen, FiMenu, FiSearch, FiX } from "react-icons/fi";
import ThemeToggle from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "每日論文" },
  { href: "/research", label: "研究速報" },
  { href: "/discoveries", label: "新聞統整" },
  { href: "/topics", label: "全部主題" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/" || pathname.startsWith("/papers");
  return pathname === href || pathname.startsWith(`${href}/`) || (href === "/research" && pathname.startsWith("/articles"));
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname() ?? "/";

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-slate-50/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <nav aria-label="主選單" className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="EduInsight 首頁">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-400 text-orange-950">
              <FiBookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-bold tracking-tight text-slate-900 dark:text-white">EduInsight</span>
              <span className="hidden text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:block">每日論文精讀・教育科技研究</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map(({ href, label }) => {
              const active = isActive(pathname, href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex min-h-[44px] items-center rounded-lg px-3 text-[15px] font-medium transition-colors ${
                    active
                      ? "text-slate-900 after:absolute after:inset-x-3 after:bottom-1.5 after:h-[3px] after:rounded-full after:bg-orange-400 dark:text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            <span className="mx-2 h-6 w-px bg-slate-200 dark:bg-slate-800" aria-hidden="true" />
            <Link
              href="/search"
              aria-label="搜尋文章"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white"
            >
              <FiSearch className="h-5 w-5" aria-hidden="true" />
            </Link>
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "關閉選單" : "開啟選單"}
            >
              {mobileOpen ? <FiX className="h-6 w-6" aria-hidden="true" /> : <FiMenu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div id="mobile-menu" className="border-t border-slate-200 py-3 dark:border-slate-800 md:hidden">
            <div className="flex flex-col gap-1">
              {[...NAV_LINKS, { href: "/search", label: "搜尋文章" }].map(({ href, label }) => {
                const active = isActive(pathname, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-[44px] items-center gap-2 rounded-lg border-l-4 px-3 text-[15px] font-medium transition-colors ${
                      active
                        ? "border-orange-400 bg-slate-100 text-slate-900 dark:bg-slate-900 dark:text-white"
                        : "border-transparent text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                    }`}
                  >
                    {href === "/search" && <FiSearch className="h-4 w-4" aria-hidden="true" />}
                    {label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
