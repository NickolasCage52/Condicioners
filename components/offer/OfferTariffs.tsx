"use client";

import { useCallback } from "react";
import { tariffs, featureComparison, bonus, TELEGRAM_LINK } from "@/content/offer-data";

function trackEvent(name: string, params?: Record<string, string>) {
  if (typeof window !== "undefined" && (window as unknown as { ym?: (id: string, n: string, p?: unknown) => void }).ym) {
    const id = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID || "";
    if (id) (window as unknown as { ym: (id: string, n: string, p?: unknown) => void }).ym(id, name, params);
  }
}

export function OfferTariffs() {
  const handleTariffClick = useCallback((id: string) => {
    trackEvent("click_tariff_select", { tariff: id });
  }, []);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl md:text-4xl font-bold text-sand-900 mb-4">
          Тарифы
        </h2>
        <p className="text-sand-600 mb-2">
          Выберите объём под ваши задачи. Оплата поэтапная. Цены и состав — из сметы.
        </p>
        <p className="text-terracotta-600 text-sm font-medium mb-10">
          {bonus.text}: {bonus.item}
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {tariffs.map((t) => (
            <div
              key={t.id}
              className={`relative rounded-2xl border-2 p-6 flex flex-col ${
                t.badge ? "border-terracotta-400 shadow-lg" : "border-sand-200 hover:border-terracotta-200"
              }`}
            >
              {t.badge && (
                <span className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-terracotta-500 text-white text-sm font-medium">
                  {t.badge}
                </span>
              )}
              <h3 className="text-xl font-bold text-sand-900 mb-1">{t.name}</h3>
              <p className="text-sand-600 text-sm mb-4">{t.shortName}</p>
              <p className="text-2xl font-bold text-terracotta-600 mb-1">
                {t.price.toLocaleString("ru-RU")} ₽
              </p>
              <p className="text-sand-500 text-sm mb-4">{t.duration}</p>
              <p className="text-sand-500 text-xs mb-4">Продление: {t.monthly}</p>
              <p className="text-sand-700 text-sm mb-6 flex-1">{t.description}</p>
              <ul className="space-y-2 mb-6 text-sm">
                {t.features.slice(0, 5).map((f, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-green-600 shrink-0">✓</span>
                    {f}
                  </li>
                ))}
                {t.features.length > 5 && (
                  <li className="text-sand-500">+ ещё {t.features.length - 5} пунктов</li>
                )}
              </ul>
              <a
                href={`#final`}
                onClick={() => handleTariffClick(t.id)}
                className="block w-full py-3 rounded-lg bg-terracotta-500 text-white font-semibold text-center hover:bg-terracotta-600 transition-colors"
              >
                {t.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <h3 className="text-xl font-bold text-sand-900 mb-4">Сравнение тарифов</h3>
        <div className="overflow-x-auto rounded-xl border border-sand-200">
          <table className="w-full min-w-[500px]">
            <thead>
              <tr className="bg-sand-100">
                <th className="text-left px-4 py-3 font-semibold text-sand-800">Что входит</th>
                <th className="px-4 py-3 font-semibold text-sand-800">Минимальный</th>
                <th className="px-4 py-3 font-semibold text-sand-800">Базовый</th>
                <th className="px-4 py-3 font-semibold text-sand-800">Максимальный</th>
              </tr>
            </thead>
            <tbody>
              {featureComparison.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-sand-50/50"}>
                  <td className="px-4 py-3 text-sand-700">{row.feature}</td>
                  {row.values.map((v, j) => (
                    <td key={j} className="px-4 py-3 text-center">
                      {v === true ? "✓" : v === false ? "—" : v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
