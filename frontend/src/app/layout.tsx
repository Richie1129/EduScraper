import type { Metadata } from "next";
import { Inter, Noto_Sans_TC } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// 中文字型由 next/font 在建置時下載並放在本站，不違反 CSP（font-src 'self'），也不必連 Google Fonts
const notoTC = Noto_Sans_TC({
  weight: ["400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-noto-tc",
  display: "swap",
  preload: false,
});

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://eduscraper.wuretedu.com").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "EduInsight｜每日 arXiv 論文精讀與教育科技研究",
    template: "%s｜EduInsight",
  },
  description:
    "每天挑 arXiv 技術與科技教育論文各 5 篇，附發表日期與一句話重點，並逐篇寫三輪精讀；另有教育科技研究速報與新聞統整。",
  keywords: [
    "教育科技",
    "EdTech",
    "自主學習",
    "SRL",
    "PBL",
    "專題式學習",
    "學習科學",
    "學術研究",
    "教育創新",
    "知識翻新",
    "arXiv",
    "論文精讀",
  ],
  openGraph: {
    type: "website",
    locale: "zh_TW",
    siteName: "EduInsight",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  // 不在根 layout 設 canonical：否則沒有自訂 canonical 的子頁都會指回首頁
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID;
  const themeInitScript = `
    (() => {
      try {
        const storageKey = "eduinsight-theme";
        const stored = window.localStorage.getItem(storageKey);
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const theme = stored === "dark" || stored === "light" ? stored : (prefersDark ? "dark" : "light");
        document.documentElement.classList.toggle("dark", theme === "dark");
        document.documentElement.dataset.theme = theme;
      } catch (error) {
        document.documentElement.classList.remove("dark");
        document.documentElement.dataset.theme = "light";
      }
    })();
  `;

  const siteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "EduInsight",
    url: SITE_URL,
    inLanguage: "zh-Hant-TW",
    description: "每日 arXiv 論文精讀、教育科技研究速報與新聞統整。",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="zh-Hant-TW" className={`${inter.variable} ${notoTC.variable}`} suppressHydrationWarning>
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="EduInsight RSS"
          href="/api/rss"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
        {adsenseId && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
            strategy="lazyOnload"
          />
        )}
      </head>
      <body className="min-h-screen flex flex-col bg-white font-sans text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-slate-900 focus:shadow">
          跳到主要內容
        </a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
