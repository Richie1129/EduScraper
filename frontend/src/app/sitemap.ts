import { MetadataRoute } from "next";
import { getAllDiscoverySlugs, getAllSlugs } from "@/lib/db";
import { getPapers, SITE_URL } from "@/lib/papers";

// 建置時資料庫尚未啟動，需在執行期定時重新產生，新文章才會進入 sitemap
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = SITE_URL;

  const slugs = await getAllSlugs();
  const discoverySlugs = await getAllDiscoverySlugs();

  const articleUrls: MetadataRoute.Sitemap = slugs.map(
    ({ slug, created_at }) => ({
      url: `${siteUrl}/articles/${slug}`,
      lastModified: new Date(created_at),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  const discoveryUrls: MetadataRoute.Sitemap = discoverySlugs.map(
    ({ slug, updated_at }) => ({
      url: `${siteUrl}/discoveries/${slug}`,
      lastModified: new Date(updated_at),
      changeFrequency: "daily",
      priority: 0.8,
    })
  );

  const papers = getPapers();
  const latestPaperDay = papers[0]?.day ? new Date(papers[0].day) : new Date();
  // lastmod 用「最後一次實質內容更新」：首頁看最新收錄日，研究速報看最新文章
  const latestArticle = slugs.reduce<Date | null>((max, { created_at }) => {
    const d = new Date(created_at);
    return !max || d > max ? d : max;
  }, null);
  const latestDiscovery = discoverySlugs.reduce<Date | null>((max, { updated_at }) => {
    const d = new Date(updated_at);
    return !max || d > max ? d : max;
  }, null);

  const paperUrls: MetadataRoute.Sitemap = papers
    .filter((p) => p.read)
    .map((p) => ({
      url: `${siteUrl}${p.read}`,
      lastModified: new Date(p.read_updated ?? p.day),
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  return [
    {
      url: siteUrl,
      lastModified: latestPaperDay,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/research`,
      lastModified: latestArticle ?? latestPaperDay,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/discoveries`,
      lastModified: latestDiscovery ?? latestPaperDay,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/topics`,
      lastModified: latestArticle ?? latestPaperDay,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...paperUrls,
    ...articleUrls,
    ...discoveryUrls,
  ];
}
