"use client";

import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

// 精讀頁的閱讀進度條、目前章節標示、回到頂端。
// 依 Figma「設計基礎」文章：長頁要讓讀者知道自己在哪、讀到多少，並能快速回到開頭。
export default function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".pr nav.top a[href^='#']"));
    const sections = links
      .map((a) => document.getElementById(a.getAttribute("href")!.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    let current = "";
    const mark = (id: string) => {
      if (id === current) return;
      current = id;
      for (const a of links) {
        if (a.getAttribute("href") === `#${id}`) {
          a.setAttribute("aria-current", "true");
          a.scrollIntoView({ block: "nearest", inline: "nearest" });
        } else {
          a.removeAttribute("aria-current");
        }
      }
    };

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        setProgress(max > 0 ? Math.min(1, doc.scrollTop / max) : 0);
        setShowTop(doc.scrollTop > 900);
        // 目前章節：開頭已進到畫面上方四成內的最後一節。
        const line = window.innerHeight * 0.4;
        let active = "";
        for (const s of sections) {
          if (s.getBoundingClientRect().top <= line) active = s.id;
          else break;
        }
        mark(active);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div
        className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent"
        role="progressbar"
        aria-label="閱讀進度"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <div className="h-full origin-left bg-orange-500 dark:bg-orange-300" style={{ transform: `scaleX(${progress})` }} />
      </div>
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0 })}
          className="fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-[0_8px_24px_-12px_rgba(66,39,1,0.35)] transition-colors hover:bg-orange-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          aria-label="回到頁首"
        >
          <FiArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
