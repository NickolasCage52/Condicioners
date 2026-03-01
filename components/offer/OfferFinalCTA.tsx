"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { tariffs } from "@/data/pricingData";
import { TELEGRAM_LINK } from "@/content/offer-data";
import { useTariffSelect } from "./TariffSelectContext";

const schema = z.object({
  name: z.string().min(2, "Введите имя"),
  phone: z.string().min(10, "Введите корректный телефон"),
  tariff: z.string().min(1, "Выберите тариф"),
  comment: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

function trackEvent(name: string) {
  if (typeof window !== "undefined" && (window as unknown as { ym?: (id: string, n: string) => void }).ym) {
    const id = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID || "";
    if (id) (window as unknown as { ym: (id: string, n: string) => void }).ym(id, name);
  }
}

export function OfferFinalCTA() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { selectedTariffId } = useTariffSelect();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    getValues,
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { tariff: "" },
  });

  useEffect(() => {
    if (selectedTariffId) {
      setValue("tariff", selectedTariffId);
    }
  }, [selectedTariffId, setValue]);

  const onSubmit = async (data: FormData) => {
    setError(null);
    try {
      const base = typeof window !== "undefined" ? window.location.origin : "";
      const res = await fetch(`${base}/api/lead`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          source: "offer",
          tariff: data.tariff,
          comment: data.comment,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Ошибка отправки");
      }
      setIsSubmitted(true);
      trackEvent("submit_callback_form");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Не удалось отправить. Попробуйте позже.");
    }
  };

  return (
    <section id="final" className="py-16 md:py-24 bg-terracotta-50/50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-sand-900 mb-4">
          Готовы начать?
        </h2>
        <p className="text-sand-600 mb-10">
          Выберите тариф или запишитесь на созвон — обсудим ваши задачи и сроки.
        </p>

        {/* Mini tariff cards */}
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          {tariffs.map((t) => (
            <div
              key={t.id}
              className="p-4 rounded-xl bg-white border border-sand-200"
            >
              <h3 className="font-semibold text-sand-900">{t.name}</h3>
              <p className="text-terracotta-600 font-bold mt-1">
                {t.price.toLocaleString("ru-RU")} ₽
              </p>
              <p className="text-sand-500 text-xs mt-1">{t.duration}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="font-semibold text-sand-900 mb-6">
              Заказать обратный звонок
            </h3>
            {isSubmitted ? (
              <div className="text-center py-8">
                <p className="text-lg font-semibold text-terracotta-600 mb-2">
                  Спасибо, {getValues("name")}!
                </p>
                <p className="text-sand-600 mb-6">
                  Мы перезвоним в ближайшее время.
                </p>
                <a
                  href={TELEGRAM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0088cc] text-white font-semibold"
                >
                  Написать в Telegram
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-sand-700 mb-1">
                    Имя *
                  </label>
                  <input
                    {...register("name")}
                    className="w-full px-4 py-3 rounded-lg border border-sand-200 focus:ring-2 focus:ring-terracotta-500"
                    placeholder="Ваше имя"
                  />
                  {errors.name && (
                    <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-sand-700 mb-1">
                    Телефон *
                  </label>
                  <input
                    {...register("phone")}
                    type="tel"
                    className="w-full px-4 py-3 rounded-lg border border-sand-200 focus:ring-2 focus:ring-terracotta-500"
                    placeholder="+7 (999) 123-45-67"
                  />
                  {errors.phone && (
                    <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-sand-700 mb-1">
                    Тариф *
                  </label>
                  <select
                    {...register("tariff")}
                    className="w-full px-4 py-3 rounded-lg border border-sand-200 focus:ring-2 focus:ring-terracotta-500"
                  >
                    <option value="">Выберите</option>
                    {tariffs.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} — {t.price.toLocaleString("ru-RU")} ₽
                      </option>
                    ))}
                  </select>
                  {errors.tariff && (
                    <p className="text-red-600 text-sm mt-1">{errors.tariff.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-sand-700 mb-1">
                    Комментарий
                  </label>
                  <textarea
                    {...register("comment")}
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border border-sand-200 focus:ring-2 focus:ring-terracotta-500"
                    placeholder="Вопросы, пожелания..."
                  />
                </div>
                {error && <p className="text-red-600 text-sm">{error}</p>}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-lg bg-terracotta-500 text-white font-semibold hover:bg-terracotta-600 disabled:opacity-50"
                >
                  {isSubmitting ? "Отправка..." : "Заказать обратный звонок"}
                </button>
              </form>
            )}
          </div>

          {/* Telegram CTA */}
          <div className="flex flex-col justify-center items-center text-center">
            <p className="text-sand-700 mb-6">
              Или обсудите проект сразу в Telegram
            </p>
            <a
              href={TELEGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("click_telegram")}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#0088cc] text-white font-semibold hover:opacity-90 transition-opacity"
            >
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
              </svg>
              Получить консультацию в Telegram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
