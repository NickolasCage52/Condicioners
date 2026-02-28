"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { quizSteps, getPriceRange, getQuizResultText, type QuizAnswer } from "@/content/quiz-data";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/content/site-content";
import { getLeadApiUrl } from "@/lib/lead-api";
import { useQuiz } from "@/components/HomeQuizProvider";

const leadSchema = z.object({
  name: z.string().min(2, "Введите имя"),
  phone: z.string().min(10, "Введите корректный телефон"),
  telegram: z.string().optional(),
  callTime: z.string().optional(),
  consent: z.boolean().refine((v) => v === true, "Необходимо согласие"),
});

type LeadFormData = z.infer<typeof leadSchema>;

export function QuizModal() {
  const { isQuizOpen, closeQuiz } = useQuiz();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, QuizAnswer>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const isResultStep = step === quizSteps.length;
  const isLeadForm = step === quizSteps.length + 1;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    getValues,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: { consent: false },
  });

  const handleAnswer = (value: string) => {
    const key = quizSteps[step].id;
    setAnswers((prev) => ({ ...prev, [key]: value }));
    if (step < quizSteps.length - 1) {
      setStep(step + 1);
    } else {
      setStep(quizSteps.length);
    }
  };

  const handleBack = () => {
    if (step > 0 && step < quizSteps.length) {
      setStep(step - 1);
    }
  };

  const onLeadSubmit = async (data: LeadFormData) => {
    setSubmitError(null);
    try {
      const res = await fetch(getLeadApiUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          source: "quiz",
          quiz_data: answers,
          telegram: data.telegram || undefined,
          call_time: data.callTime
            ? ({ morning: "Утром 9–12", afternoon: "Днём 12–17", evening: "Вечером 17–20" } as Record<string, string>)[data.callTime]
            : undefined,
          consent: data.consent,
        }),
      });
      if (!res.ok) throw new Error("Ошибка отправки");
      setIsSubmitted(true);
      if (typeof window !== "undefined" && (window as unknown as { ym?: (id: string, goal: string) => void }).ym) {
        (window as unknown as { ym: (id: string, goal: string) => void }).ym(
          process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID || "",
          "form_submit"
        );
      }
    } catch {
      setSubmitError("Не удалось отправить. Попробуйте позже или позвоните нам.");
    }
  };

  const priceRange = getPriceRange(answers);
  const resultText = getQuizResultText(answers);

  if (!isQuizOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={closeQuiz}
        aria-hidden
      />
      <div className="relative bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-xl font-bold text-sand-900">
              {step < quizSteps.length
                ? quizSteps[step].question
                : isResultStep
                  ? "Отлично! Мы подобрали для вас оптимальные варианты"
                  : isSubmitted
                    ? "Заявка отправлена"
                    : "Укажите контакты"}
            </h2>
            <button
              type="button"
              onClick={closeQuiz}
              className="p-2 rounded-lg hover:bg-sand-100 text-sand-600"
              aria-label="Закрыть"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Progress */}
          {step < quizSteps.length && (
            <div className="mb-6">
              <div className="h-1.5 bg-sand-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-300"
                  style={{ width: `${((step + 1) / quizSteps.length) * 100}%` }}
                />
              </div>
              <p className="text-sm text-sand-500 mt-1">
                Шаг {step + 1} из {quizSteps.length}
              </p>
            </div>
          )}

          {/* Quiz options */}
          {step < quizSteps.length && (
            <div className="space-y-2">
              {quizSteps[step].options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleAnswer(opt)}
                  className="w-full text-left px-4 py-3 rounded-lg border border-sand-200 hover:border-accent hover:bg-accent/5 transition-colors font-medium"
                >
                  {opt}
                </button>
              ))}
              {step > 0 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="mt-4 text-sm text-sand-500 hover:text-sand-700"
                >
                  ← Назад
                </button>
              )}
            </div>
          )}

          {/* Result step */}
          {isResultStep && (
            <div className="space-y-4">
              <p className="text-sand-700">{resultText.summary}</p>
              <p className="font-semibold text-accent-dark">{priceRange.label}</p>
              <p className="text-sm text-sand-600">
                Примеры подходящих моделей: {resultText.models.join(", ")}
              </p>
              <p className="text-sand-600 text-sm">
                Укажите контакты — мастер перезвонит и уточнит детали
              </p>
              <Button
                size="lg"
                onClick={() => setStep(quizSteps.length + 1)}
                className="w-full"
              >
                Получить звонок мастера
              </Button>
            </div>
          )}

          {/* Lead form */}
          {isLeadForm && !isSubmitted && (
            <form onSubmit={handleSubmit(onLeadSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-sand-700 mb-1">
                  Имя *
                </label>
                <input
                  {...register("name")}
                  className="w-full px-4 py-2 rounded-lg border border-sand-200 focus:ring-2 focus:ring-accent focus:border-accent"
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
                  className="w-full px-4 py-2 rounded-lg border border-sand-200 focus:ring-2 focus:ring-accent focus:border-accent"
                  placeholder="+7 (999) 123-45-67"
                />
                {errors.phone && (
                  <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-sand-700 mb-1">
                  Telegram (необязательно)
                </label>
                <input
                  {...register("telegram")}
                  className="w-full px-4 py-2 rounded-lg border border-sand-200 focus:ring-2 focus:ring-accent"
                  placeholder="@username"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-sand-700 mb-1">
                  Удобное время звонка
                </label>
                <select
                  {...register("callTime")}
                  className="w-full px-4 py-2 rounded-lg border border-sand-200 focus:ring-2 focus:ring-accent"
                >
                  <option value="">Выберите</option>
                  <option value="morning">Утром 9–12</option>
                  <option value="afternoon">Днём 12–17</option>
                  <option value="evening">Вечером 17–20</option>
                </select>
              </div>
              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  {...register("consent")}
                  id="consent"
                  className="mt-1"
                />
                <label htmlFor="consent" className="text-sm text-sand-600">
                  Соглашаюсь на{" "}
                  <Link href="/privacy#pd" className="text-accent hover:underline">
                    обработку персональных данных
                  </Link>
                </label>
              </div>
              {errors.consent && (
                <p className="text-red-600 text-sm">{errors.consent.message}</p>
              )}
              {submitError && <p className="text-red-600 text-sm">{submitError}</p>}
              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Отправка..." : "Получить звонок мастера"}
              </Button>
            </form>
          )}

          {/* Success */}
          {isSubmitted && (
            <div className="text-center py-6">
              <p className="text-lg font-semibold text-accent-dark mb-2">
                Спасибо, {getValues("name")}!
              </p>
              <p className="text-sand-600 mb-4">
                Мастер свяжется с вами в течение нескольких часов. Можете также
                написать нам сразу:
              </p>
              <a
                href={siteConfig.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0088cc] text-white font-semibold hover:opacity-90"
              >
                Написать в Telegram
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
