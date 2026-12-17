import { MetadataRoute } from "next";
import { getAllDiscoverySlugs, getAllSlugs } from "@/lib/db";
import { getPapers } from "@/lib/papers";

// 建置時資料庫尚未啟動，需在執行期定時重新產生，新文章才會進入 sitemap
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://eduinsight.tw";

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

  const paperUrls: MetadataRoute.Sitemap = getPapers()
    .filter((p) => p.read)
    .map((p) => ({
      url: `${siteUrl}${p.read}`,
      lastModified: new Date(p.day),
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/research`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/discoveries`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/topics`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/search`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6,
    },
    ...paperUrls,
    ...articleUrls,
    ...discoveryUrls,
  ];
}
