import papersData from "../../content/papers.json";

// 每日 arXiv 論文：資料存在 content/papers.json，精讀頁為 public/read/<arXiv ID>.html
// 每日排程新增論文時，只要在 JSON 加一筆並放上精讀頁，推上 main 即自動部署
export type PaperCategory = "技術" | "科技教育";

export interface Paper {
  id: string; // arXiv ID，例如 2612.23360
  title: string;
  cat: PaperCategory;
  pub: string; // arXiv 第一版提交日 YYYY-MM-DD
  day: string; // 收錄日期 YYYY-MM-DD
  ver: string; // 最新版本，例如「v1（2026-12-14）」
  arxiv_cat: string;
  rel: "高" | "中" | "低";
  org: string;
  gist: string; // 一句話重點
  read: string; // 精讀頁路徑，空字串代表尚未完成
}

export function getPapers(): Paper[] {
  return (papersData as Paper[])
    .map((p) => ({ ...p, read: p.read ? `/read/${p.id}.html` : "" }))
    .sort((a, b) => (a.day === b.day ? a.cat.localeCompare(b.cat) : b.day.localeCompare(a.day)));
}
