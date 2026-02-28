"use client";

import { siteConfig } from "@/content/site-content";
import { useQuiz } from "@/components/HomeQuizProvider";

export function MobileStickyBar() {
  const { openQuiz } = useQuiz();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-sand-200 shadow-lg safe-area-pb">
      <div className="flex items-center justify-around py-3 px-4">
        <a
          href={`tel:${siteConfig.phoneRaw.replace(/\s/g, "")}`}
          className="flex flex-col items-center gap-1 text-sand-700 hover:text-terracotta-600"
          data-calltracking="mobile-call"
          aria-label="Позвонить"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span className="text-xs font-medium">Позвонить</span>
        </a>
        <a
          href={siteConfig.telegram}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 text-sand-700 hover:text-[#0088cc]"
          aria-label="Написать в Telegram"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
          </svg>
          <span className="text-xs font-medium">Telegram</span>
        </a>
        <button
          type="button"
          onClick={openQuiz}
          className="flex flex-col items-center gap-1 text-terracotta-600 font-semibold"
          aria-label="Подобрать кондиционер"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
          <span className="text-xs">Квиз</span>
        </button>
      </div>
    </div>
  );
}
