"use client";

import { LeadForm } from "@/components/forms/LeadForm";
import { siteConfig } from "@/content/site-content";

export function FinalCTASection() {
  return (
    <section className="py-16 lg:py-24 bg-terracotta-100/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-sand-900 text-center mb-4">
            Получите расчёт стоимости — это бесплатно и ни к чему не обязывает
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <LeadForm source="footer-cta" buttonText="Хочу расчёт" showArea={true} />
              <p className="text-xs text-sand-500 text-center mt-2">
                Мастер перезвонит в течение 2 часов в рабочее время. Без спама.
              </p>
            </div>
            <div className="flex flex-col justify-center items-center gap-4">
              <a
                href={siteConfig.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-[#0088cc] text-white font-semibold hover:opacity-90 transition-opacity"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
                </svg>
                Написать в Telegram
              </a>
              <a
                href={`tel:${siteConfig.phoneRaw.replace(/\s/g, "")}`}
                className="text-sand-700 font-semibold hover:text-terracotta-600"
                data-calltracking="footer-cta"
              >
                {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
