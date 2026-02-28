"use client";

import { useState } from "react";
import { useQuiz } from "@/components/HomeQuizProvider";
import { Button } from "@/components/ui/Button";
import { LeadFormModal } from "@/components/forms/LeadFormModal";
import {
  homePackages,
  businessPackages,
  featureComparison,
  howToChooseScenarios,
} from "@/content/tariff-data";

function TariffCard({
  pkg,
  onCta,
}: {
  pkg: (typeof homePackages)[0];
  onCta: (source: string) => void;
}) {
  const { openQuiz } = useQuiz();

  const handleCta = () => {
    if (pkg.ctaSource === "quiz") {
      openQuiz();
    } else {
      onCta(pkg.ctaSource);
    }
  };

  return (
    <div className="relative flex flex-col rounded-2xl border-2 border-sand-200 bg-white p-6 lg:p-8 shadow-sm hover:border-terracotta-300 hover:shadow-md transition-all">
      {pkg.badge && (
        <span className="absolute -top-3 left-6 px-3 py-1 bg-terracotta-500 text-white text-sm font-medium rounded-full">
          {pkg.badge}
        </span>
      )}
      <h3 className="text-xl lg:text-2xl font-bold text-sand-900 mb-2">
        {pkg.name}
      </h3>
      <p className="text-sand-600 text-sm mb-4">{pkg.forWhom}</p>
      <ul className="space-y-2 mb-6 flex-1">
        {pkg.includes.map((item) => (
          <li key={item} className="flex gap-2 text-sand-700">
            <span className="text-green-600 shrink-0">✅</span>
            {item}
          </li>
        ))}
      </ul>
      <p className="font-semibold text-sand-900 mb-4">{pkg.outcome}</p>
      <div className="border-t border-sand-200 pt-4">
        <p className="text-sand-500 text-sm mb-2">
          Стоимость рассчитывается индивидуально
        </p>
        <Button className="w-full" size="lg" onClick={handleCta}>
          {pkg.cta}
        </Button>
        {pkg.riskClose.length > 0 && (
          <p className="text-xs text-sand-500 mt-2">
            {pkg.riskClose.join(" • ")}
          </p>
        )}
      </div>
    </div>
  );
}

export function TariffSection() {
  const { openQuiz } = useQuiz();
  const [tab, setTab] = useState<"home" | "business">("home");
  const [formSource, setFormSource] = useState<string | null>(null);

  const packages = tab === "home" ? homePackages : businessPackages;

  return (
    <>
      <section className="py-16 lg:py-24 bg-sand-50" id="packages">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-sand-900 text-center mb-4">
            Тарифные пакеты
          </h2>
          <p className="text-sand-600 text-center mb-10 max-w-2xl mx-auto">
            Выберите подходящий вариант — стоимость рассчитаем индивидуально
          </p>

          {/* Tabs */}
          <div className="flex justify-center gap-2 mb-10">
            <button
              type="button"
              onClick={() => setTab("home")}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                tab === "home"
                  ? "bg-terracotta-500 text-white"
                  : "bg-white border border-sand-200 text-sand-700 hover:border-terracotta-300"
              }`}
            >
              Для дома
            </button>
            <button
              type="button"
              onClick={() => setTab("business")}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                tab === "business"
                  ? "bg-terracotta-500 text-white"
                  : "bg-white border border-sand-200 text-sand-700 hover:border-terracotta-300"
              }`}
            >
              Для бизнеса
            </button>
          </div>

          {/* Tariff cards */}
          <div
            className={`grid gap-6 mb-16 ${
              packages.length === 3
                ? "lg:grid-cols-3"
                : "lg:grid-cols-2 max-w-4xl mx-auto"
            }`}
          >
            {packages.map((pkg) => (
              <TariffCard
                key={pkg.id}
                pkg={pkg}
                onCta={(source) => setFormSource(source)}
              />
            ))}
          </div>

          {/* Feature comparison (только для дома) */}
          {tab === "home" && (
            <div className="mb-16 overflow-x-auto">
              <h3 className="text-xl font-bold text-sand-900 mb-4">
                Сравнение пакетов
              </h3>
              <table className="w-full min-w-[600px] border border-sand-200 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-sand-100">
                    <th className="text-left px-4 py-3 font-semibold text-sand-800">
                      Что входит
                    </th>
                    <th className="px-4 py-3 font-semibold text-sand-800">
                      Базовый
                    </th>
                    <th className="px-4 py-3 font-semibold text-sand-800">
                      Под ключ
                    </th>
                    <th className="px-4 py-3 font-semibold text-sand-800">
                      Комплексное
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {featureComparison.map((row, i) => (
                    <tr
                      key={row.feature}
                      className={i % 2 === 0 ? "bg-white" : "bg-sand-50/50"}
                    >
                      <td className="px-4 py-3 text-sand-700">{row.feature}</td>
                      <td className="px-4 py-3 text-center">
                        {row.basic === true ? "✅" : row.basic === false ? "❌" : row.basic}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {row.turnkey === true ? "✅" : row.turnkey === false ? "❌" : row.turnkey}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {row.complex === true ? "✅" : row.complex === false ? "❌" : row.complex}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* How to choose */}
          <div className="bg-white rounded-xl border border-sand-200 p-6 lg:p-8">
            <h3 className="text-xl font-bold text-sand-900 mb-4">
              Не уверены, какой пакет вам подойдёт?
            </h3>
            <ul className="space-y-3 mb-6">
              {howToChooseScenarios.map((s) => (
                <li key={s.question} className="flex flex-wrap gap-2">
                  <span className="text-sand-700">«{s.question}»</span>
                  <span className="text-terracotta-600 font-medium">
                    → {s.answer}
                  </span>
                </li>
              ))}
            </ul>
            <Button size="lg" onClick={openQuiz}>
              Пройдите квиз — подберём за 2 минуты
            </Button>
            <p className="text-xs text-sand-500 mt-2">
              Мастер перезвонит в течение 2 часов
            </p>
          </div>
        </div>
      </section>

      {formSource && (
        <LeadFormModal
          source={formSource}
          onClose={() => setFormSource(null)}
          title={
            formSource === "tariff-basic"
              ? "Узнать стоимость монтажа"
              : "Запросить КП для бизнеса"
          }
        />
      )}
    </>
  );
}
