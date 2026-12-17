"use client";

import { useState } from "react";
import { FiMail, FiCheckCircle } from "react-icons/fi";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setMessage("訂閱成功！感謝您的加入，我們將每週寄送精選研究給您。");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data?.message ?? "訂閱失敗，請稍後再試。");
      }
    } catch {
      setStatus("error");
      setMessage("網路錯誤，請稍後再試。");
    }
  };

  return (
    <div className="rounded-3xl bg-orange-50 p-8 text-slate-900 ring-1 ring-orange-200 dark:bg-slate-900 dark:text-white dark:ring-slate-700 sm:p-10">
      <div className="text-center mb-6">
        <FiMail className="w-10 h-10 mx-auto mb-2 text-orange-600 dark:text-orange-300" aria-hidden="true" />
        <h2 className="text-2xl font-bold mb-2">每週精選研究電子報</h2>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          每週五信箱收到精選 5 篇教育科技重點研究摘要，零時間壓力掌握學術前沿。
        </p>
      </div>

      {status === "success" ? (
        <div className="text-center py-4">
          <p className="text-green-700 dark:text-green-300 font-semibold text-lg flex items-center justify-center gap-2">
            <FiCheckCircle aria-hidden="true" /> {message}
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            電子郵件地址
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            disabled={status === "loading"}
            className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-300 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder-slate-400 disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="whitespace-nowrap rounded-xl bg-orange-400 px-6 py-3 font-bold text-orange-950 transition-all hover:bg-orange-300 active:scale-95 disabled:opacity-60"
          >
            {status === "loading" ? "訂閱中…" : "免費訂閱"}
          </button>
        </form>
      )}

      {status === "error" && (
        <p className="text-center text-red-700 dark:text-red-300 mt-3 text-sm">{message}</p>
      )}
    </div>
  );
}
