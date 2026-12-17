import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/papers";

// 全站開放索引；AI 搜尋爬蟲（OAI-SearchBot、Claude-SearchBot、PerplexityBot）也一併明確放行，
// 讓 ChatGPT／Claude／Perplexity 的搜尋結果能引用精讀頁。訓練用爬蟲沿用預設規則，要擋再另外加。
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/admin/"] },
      { userAgent: ["OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"], allow: "/", disallow: ["/api/", "/admin/"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
