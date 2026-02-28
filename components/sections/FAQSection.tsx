"use client";

import { useState } from "react";
import { faqData } from "@/content/site-content";
import { siteConfig } from "@/content/site-content";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 lg:py-24 bg-sand-50">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-sand-900 text-center mb-12">
          Частые вопросы
        </h2>
        <div className="space-y-2">
          {faqData.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-lg border border-sand-200 overflow-hidden"
            >
              <button
                type="button"
                className="w-full text-left px-6 py-4 font-medium text-sand-900 flex justify-between items-center hover:bg-sand-50"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
              >
                {item.q}
                <span className="text-terracotta-500 text-xl">
                  {openIndex === i ? "−" : "+"}
                </span>
              </button>
              {openIndex === i && (
                <div className="px-6 pb-4 text-sand-600 text-sm">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="text-center mt-8 text-sand-600">
          Не нашли ответ?{" "}
          <a
            href={siteConfig.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-terracotta-600 font-medium hover:underline"
          >
            Задать вопрос мастеру в Telegram
          </a>
        </p>
      </div>
    </section>
  );
}
