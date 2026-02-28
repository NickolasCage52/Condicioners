"use client";

import { TELEGRAM_LINK } from "@/content/offer-data";

interface OfferHeroProps {
  onScrollToTariffs: () => void;
}

export function OfferHero({ onScrollToTariffs }: OfferHeroProps) {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-terracotta-50/80 via-sand-50 to-white" />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        <p className="text-terracotta-600 font-semibold text-sm uppercase tracking-wide mb-4">
          Коммерческое предложение
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-sand-900 leading-tight mb-6">
          Сайт, который превращает трафик в заявки для ТермоРай
        </h1>
        <p className="text-lg sm:text-xl text-sand-600 mb-10 max-w-2xl">
          Заявки на подбор кондиционеров. Заявки на установку. Конверсия в звонки и Telegram.
          Новороссийск и край. Под ключ.
        </p>
        <div className="flex flex-wrap gap-4 mb-10">
          <button
            type="button"
            onClick={onScrollToTariffs}
            className="px-6 py-4 rounded-xl bg-terracotta-500 text-white font-semibold hover:bg-terracotta-600 transition-colors shadow-lg"
          >
            Выбрать тариф
          </button>
          <a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-4 rounded-xl border-2 border-sand-300 text-sand-800 font-semibold hover:border-terracotta-400 hover:bg-terracotta-50 transition-colors"
          >
            Получить консультацию в Telegram
          </a>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-sand-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="text-terracotta-500">✓</span> 16 лет опыта клиента
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-terracotta-500">✓</span> Новороссийск + край
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-terracotta-500">✓</span> Под ключ
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-terracotta-500">✓</span> Гарантия по договору
          </span>
        </div>
      </div>
    </section>
  );
}
