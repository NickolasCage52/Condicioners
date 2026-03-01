"use client";

import React, { useState, useCallback } from "react";
import { tariffs, featureMatrix } from "@/data/pricingData";
import { useTariffSelect } from "./TariffSelectContext";
import { BonusReveal } from "./BonusReveal";

function trackEvent(name: string, params?: Record<string, string>) {
  if (typeof window !== "undefined" && (window as unknown as { ym?: (id: string, n: string, p?: unknown) => void }).ym) {
    const id = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID || "";
    if (id) (window as unknown as { ym: (id: string, n: string, p?: unknown) => void }).ym(id, name, params);
  }
}

function formatPrice(n: number) {
  return n.toLocaleString("ru-RU") + " ₽";
}

function FeatureCell({ value }: { value: boolean | string }) {
  if (value === true) {
    return <span className="text-green-600 font-semibold">✓</span>;
  }
  if (value === false) {
    return <span className="text-sand-400">—</span>;
  }
  return <span className="text-sand-700">{value}</span>;
}

const TABLE_GROUPS: { title: string; start: number; end: number }[] = [
  { title: "Маркетинг и исследование", start: 0, end: 3 },
  { title: "Сайт и дизайн", start: 3, end: 10 },
  { title: "Аналитика и интеграции", start: 10, end: 13 },
  { title: "Автоматизация", start: 13, end: 16 },
  { title: "Реклама", start: 16, end: 18 },
  { title: "SEO и масштабирование", start: 18, end: 22 },
  { title: "Авито", start: 22, end: 23 },
  { title: "Условия", start: 23, end: 25 },
];

export function OfferTariffs() {
  const { selectAndScrollToForm } = useTariffSelect();
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [mobileTableTab, setMobileTableTab] = useState<"minimal" | "basic" | "max">("basic");

  const toggleCardExpanded = useCallback((id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleTariffSelect = useCallback(
    (id: string) => {
      trackEvent("click_tariff_select", { tariff: id });
      selectAndScrollToForm(id);
    },
    [selectAndScrollToForm]
  );

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl md:text-4xl font-bold text-sand-900 mb-4">
          Тарифы
        </h2>
        <p className="text-sand-600 mb-10">
          Выберите объём под ваши задачи. Оплата поэтапная. Цены и состав — из сметы.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {tariffs.map((t) => (
            <div
              key={t.id}
              className={`relative rounded-2xl border-2 p-6 flex flex-col transition-colors ${
                t.badge
                  ? "border-terracotta-400 bg-terracotta-50/30 shadow-lg"
                  : "border-sand-200 hover:border-terracotta-200 bg-white"
              }`}
            >
              {t.badge && (
                <span className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-terracotta-500 text-white text-sm font-medium">
                  ⭐ {t.badge}
                </span>
              )}
              <h3 className="text-xl md:text-2xl font-bold text-sand-900 mb-1 mt-1">{t.name}</h3>
              <p className="text-sand-600 text-sm font-medium mb-2">{t.subtitle}</p>
              <p className="text-sand-500 text-sm italic mb-4">{t.forWhom}</p>
              <p className="text-2xl font-bold text-terracotta-600 mb-0">
                {formatPrice(t.price)}
              </p>
              <p className="text-sand-500 text-xs mb-4">Оплата поэтапная. Цена и состав — из сметы.</p>
              <p className="text-sand-600 text-sm mb-4">⏱ {t.duration}</p>
              <ul className="space-y-2 mb-4 text-sm flex-1">
                {t.keyPoints.map((f, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-green-600 shrink-0">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mb-4">
                <button
                  type="button"
                  onClick={() => toggleCardExpanded(t.id)}
                  className="text-terracotta-600 text-sm font-medium hover:underline"
                >
                  {expandedCards[t.id] ? "Скрыть" : "Показать все пункты"}
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    expandedCards[t.id] ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  {expandedCards[t.id] && (
                    <ul className="space-y-2 mt-2 text-sm">
                      {t.extraPoints.map((f, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-green-600 shrink-0">✓</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-sand-100/80 mb-6">
                <p className="text-sand-800 text-sm font-medium">
                  Что вы получаете → {t.result}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleTariffSelect(t.id)}
                className="block w-full py-3 rounded-lg bg-terracotta-500 text-white font-semibold text-center hover:bg-terracotta-600 transition-colors"
              >
                Выбрать тариф
              </button>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <h3 className="text-xl font-bold text-sand-900 mb-4">Что входит в каждый тариф</h3>

        {/* Mobile: tabs */}
        <div className="md:hidden mb-4 flex gap-2">
          {(["minimal", "basic", "max"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMobileTableTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                mobileTableTab === tab
                  ? "bg-terracotta-500 text-white"
                  : "bg-sand-200 text-sand-700 hover:bg-sand-300"
              }`}
            >
              {tab === "minimal" ? "Минимальный" : tab === "basic" ? "Базовый" : "Максимальный"}
            </button>
          ))}
        </div>

        {/* Desktop: full table with sticky header */}
        <div className="hidden md:block overflow-x-auto rounded-xl border border-sand-200 max-h-[70vh] overflow-y-auto">
          <table className="w-full min-w-[600px]">
            <thead className="sticky top-0 z-10 bg-sand-100 shadow-sm">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-sand-800">Что входит</th>
                <th className="px-4 py-3 font-semibold text-sand-800">Минимальный</th>
                <th className="px-4 py-3 font-semibold text-sand-800">Базовый</th>
                <th className="px-4 py-3 font-semibold text-sand-800">Максимальный</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_GROUPS.map((group, gi) => (
                <React.Fragment key={gi}>
                  <tr className="bg-sand-100/70">
                    <td colSpan={4} className="px-4 py-2 font-semibold text-sand-800 text-sm">
                      {group.title}
                    </td>
                  </tr>
                  {featureMatrix.slice(group.start, group.end).map((row, ri) => (
                    <tr
                      key={`${gi}-${ri}`}
                      className={featureMatrix.indexOf(row) === featureMatrix.length - 1 ? "bg-terracotta-50/50 font-semibold" : ri % 2 === 0 ? "bg-white" : "bg-sand-50/50"}
                    >
                      <td className="px-4 py-3 text-sand-700">{row.label}</td>
                      <td className="px-4 py-3 text-center">
                        <FeatureCell value={row.minimal} />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <FeatureCell value={row.basic} />
                      </td>
                      <td className="px-4 py-3 text-center">
                        <FeatureCell value={row.max} />
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile: single column table */}
        <div className="md:hidden rounded-xl border border-sand-200 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-sand-100">
                <th className="text-left px-4 py-3 font-semibold text-sand-800">Что входит</th>
                <th className="px-4 py-3 font-semibold text-sand-800 w-24 text-center">
                  {mobileTableTab === "minimal" ? "Минимальный" : mobileTableTab === "basic" ? "Базовый" : "Максимальный"}
                </th>
              </tr>
            </thead>
            <tbody>
              {TABLE_GROUPS.map((group, gi) => (
                <React.Fragment key={`m-${gi}`}>
                  <tr className="bg-sand-100/70">
                    <td colSpan={2} className="px-4 py-2 font-semibold text-sand-800 text-sm">
                      {group.title}
                    </td>
                  </tr>
                  {featureMatrix.slice(group.start, group.end).map((row, ri) => {
                    const val = mobileTableTab === "minimal" ? row.minimal : mobileTableTab === "basic" ? row.basic : row.max;
                    const isLast = featureMatrix.indexOf(row) === featureMatrix.length - 1;
                    return (
                      <tr
                        key={`m-${gi}-${ri}`}
                        className={isLast ? "bg-terracotta-50/50 font-semibold" : ri % 2 === 0 ? "bg-white" : "bg-sand-50/50"}
                      >
                        <td className="px-4 py-3 text-sand-700">{row.label}</td>
                        <td className="px-4 py-3 text-center">
                          <FeatureCell value={val} />
                        </td>
                      </tr>
                    );
                  })}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        <BonusReveal />
      </div>
    </section>
  );
}
