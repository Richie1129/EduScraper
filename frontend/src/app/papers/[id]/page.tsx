import type { Metadata } from "next";
import Script from "next/script";
import ReadingProgress from "@/components/ReadingProgress";
import { notFound } from "next/navigation";
import { getPaper, getPapers, getReadContent, SITE_URL } from "@/lib/papers";
import "./paper-read.css";

// 精讀頁全部在建置時產生成靜態 HTML，搜尋引擎與 AI 爬蟲不必執行 JavaScript 就讀得到全文
export const dynamicParams = false;

export function generateStaticParams() {
  return getPapers()
    .filter((p) => p.read)
    .map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const paper = getPaper(params.id);
  if (!paper) return {};
  const title = `${paper.short_title ?? paper.zh_title ?? paper.title}｜EduInsight`;
  const description = paper.read_desc ?? paper.gist;
  const url = `/papers/${paper.id}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    authors: paper.authors?.map((name) => ({ name })),
    openGraph: {
      type: "article",
      url,
      siteName: "EduInsight",
      locale: "zh_TW",
      title,
      description,
      publishedTime: paper.day,
      modifiedTime: paper.read_updated ?? paper.day,
      section: paper.cat,
      tags: [paper.cat, paper.arxiv_cat, "論文精讀", "arXiv"],
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "EduInsight 每日論文精讀" }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function PaperReadPage({ params }: { params: { id: string } }) {
  const paper = getPaper(params.id);
  const content = paper?.read ? getReadContent(params.id) : null;
  if (!paper || !content) notFound();

  const pageUrl = `${SITE_URL}/papers/${paper.id}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: paper.zh_title ?? paper.title,
      description: paper.read_desc ?? paper.gist,
      inLanguage: "zh-Hant-TW",
      url: pageUrl,
      mainEntityOfPage: pageUrl,
      datePublished: paper.day,
      dateModified: paper.read_updated ?? paper.day,
      image: `${SITE_URL}/opengraph-image`,
      articleSection: paper.cat,
      keywords: ["論文精讀", paper.cat, paper.arxiv_cat, "arXiv"].join(", "),
      author: { "@type": "Organization", name: "EduInsight", url: SITE_URL },
      publisher: { "@type": "Organization", name: "EduInsight", url: SITE_URL },
      about: {
        "@type": "ScholarlyArticle",
        name: paper.title,
        headline: paper.title,
        url: `https://arxiv.org/abs/${paper.id}`,
        sameAs: `https://arxiv.org/abs/${paper.id}`,
        identifier: `arXiv:${paper.id}`,
        datePublished: paper.pub,
        inLanguage: "en",
        ...(paper.authors ? { author: paper.authors.map((name) => ({ "@type": "Person", name })) } : {}),
        ...(paper.venue ? { publication: { "@type": "PublicationEvent", name: paper.venue } } : {}),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "每日論文", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: paper.zh_title ?? paper.title, item: pageUrl },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ReadingProgress />
      <div className="pr" dangerouslySetInnerHTML={{ __html: content.html }} />
      {content.script && (
        <Script id={`paper-read-${paper.id}`} strategy="afterInteractive">
          {content.script}
        </Script>
      )}
    </>
  );
}
