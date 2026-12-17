import fs from "node:fs";
import path from "node:path";
import papersData from "../../content/papers.json";

// 每日 arXiv 論文：清單存在 content/papers.json。
// 精讀頁內文放在 content/read/<arXiv ID>.html（只含 <body> 內容），
// 互動用的小腳本放在 content/read/<arXiv ID>.js（可省略），由 /papers/[id] 頁面讀入。
// 每日排程新增論文時：JSON 加一筆；完成精讀後把 read 設為 "yes" 並放上兩個檔案，推上 main 即自動部署。
export type PaperCategory = "技術" | "科技教育";

export interface Paper {
  id: string; // arXiv ID，例如 2612.23360
  title: string; // 原文標題
  cat: PaperCategory;
  pub: string; // arXiv 第一版提交日 YYYY-MM-DD
  day: string; // 收錄日期 YYYY-MM-DD
  ver: string; // 最新版本，例如「v1（2026-12-14）」
  arxiv_cat: string;
  rel: "高" | "中" | "低";
  org: string;
  gist: string; // 一句話重點
  read: string; // 有精讀頁時為站內網址 /papers/<id>，否則為空字串
  zh_title?: string; // 精讀頁的中文標題（頁面 H1）
  short_title?: string; // 給 <title> 用的短標題，約 30 字內
  authors?: string[];
  venue?: string;
  read_desc?: string; // 精讀頁的 meta description
  read_updated?: string; // 精讀頁最後修改日 YYYY-MM-DD
}

const READ_DIR = path.join(process.cwd(), "content", "read");

export function getPapers(): Paper[] {
  return (papersData as Paper[])
    .map((p) => ({ ...p, read: p.read ? `/papers/${p.id}` : "" }))
    .sort((a, b) => (a.day === b.day ? a.cat.localeCompare(b.cat) : b.day.localeCompare(a.day)));
}

export function getPaper(id: string): Paper | undefined {
  return getPapers().find((p) => p.id === id);
}

export function getReadContent(id: string): { html: string; script: string } | null {
  if (!/^\d{4}\.\d{4,5}$/.test(id)) return null;
  const htmlFile = path.join(READ_DIR, `${id}.html`);
  if (!fs.existsSync(htmlFile)) return null;
  const jsFile = path.join(READ_DIR, `${id}.js`);
  return {
    html: fs.readFileSync(htmlFile, "utf8"),
    script: fs.existsSync(jsFile) ? fs.readFileSync(jsFile, "utf8") : "",
  };
}

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://eduscraper.wuretedu.com").replace(/\/$/, "");
