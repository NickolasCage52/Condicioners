"use client";

import { useState } from "react";

const faqs = [
  { q: "Почему такая цена?", a: "Цена отражает объём: исследование, дизайн, разработка, копирайтинг, интеграции. Минимальный тариф — быстрый старт за 45 000 ₽. Максимальный — полный комплекс с Авито и SEO." },
  { q: "Почему такие сроки? Нельзя быстрее?", a: "14 дней — для многостраничника с исследованием это реалистично. 21–45 дней — для расширенных тарифов с рекламой и Авито. Качество требует времени." },
  { q: "Кто пишет тексты?", a: "Копирайтинг входит в состав. Тексты на основе брифа и исследования. При необходимости — уточняем детали у вас." },
  { q: "Что если нет фото?", a: "Используем placeholder и стоки. Рекомендуем снять ролики с владельцем — это сильно повышает доверие." },
  { q: "Как будут идти заявки?", a: "Формы и квиз → отправка в Telegram. Опционально — на почту, в CRM. Обратный звонок — по форме." },
  { q: "Что с SEO?", a: "SEO-оптимизация входит во все тарифы: структура, мета-теги, schema.org, sitemap. Расширенное SEO — в максимальном тарифе." },
  { q: "Что с поддержкой после запуска?", a: "Ежемесячное продление (30 000 / 60 000 ₽) — в базовом и максимальном. В минимальном — разовая разработка." },
  { q: "Можно ли внести правки?", a: "Да. Исправления в рамках оговорённого периода — по договору. Доработки сверх состава — отдельно." },
  { q: "Какие доступы передаёте?", a: "Хостинг, домен, Яндекс.Метрика, Telegram-бот — по условиям договора. Исходники — оговариваются." },
  { q: "Тестовый бюджет на рекламу?", a: "Для тарифов с контекстом и Авито — тестовый бюджет нужен отдельно. Сумма — по согласованию." },
];

export function OfferFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-sand-900 mb-4">
          Возражения и ответы
        </h2>
        <p className="text-sand-600 mb-10">
          Частые вопросы. Отвечаем честно.
        </p>
        <div className="space-y-2">
          {faqs.map((item, i) => (
            <div
              key={i}
              className="rounded-xl border border-sand-200 overflow-hidden"
            >
              <button
                type="button"
                className="w-full text-left px-5 py-4 font-medium text-sand-900 flex justify-between items-center hover:bg-sand-50"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                {item.q}
                <span className="text-terracotta-500 text-xl">
                  {openIndex === i ? "−" : "+"}
                </span>
              </button>
              {openIndex === i && (
                <div className="px-5 pb-4 text-sand-600 text-sm">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
