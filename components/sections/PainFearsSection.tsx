"use client";

import { useQuiz } from "@/components/HomeQuizProvider";
import { Button } from "@/components/ui/Button";

const fears = [
  {
    fear: "Боюсь переплатить",
    response:
      "Честный подбор под ваш метраж и бюджет — без навязывания лишнего",
    icon: "💸",
  },
  {
    fear: "А вдруг криво установят?",
    response:
      "Аттестованные мастера, фото/видео каждого этапа монтажа",
    icon: "🔧",
  },
  {
    fear: "Сломается через сезон?",
    response:
      "Гарантия на монтаж 1 год + гарантия на оборудование по условиям производителя",
    icon: "🛡️",
  },
  {
    fear: "Долго ждать?",
    response:
      "Типовой монтаж часто занимает до 2 часов; расписание согласуем в удобное для вас время",
    icon: "⏱️",
  },
];

export function PainFearsSection() {
  const { openQuiz } = useQuiz();

  return (
    <section className="py-16 lg:py-24 bg-white" id="fears">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-bold text-sand-900 text-center mb-12">
          Знакомо? Большинство наших клиентов приходят с этим
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {fears.map((item) => (
            <div
              key={item.fear}
              className="flex gap-4 p-6 rounded-xl border border-sand-200 bg-sand-50/50 hover:border-terracotta-200 transition-colors"
            >
              <span className="text-3xl shrink-0" aria-hidden>
                {item.icon}
              </span>
              <div>
                <h3 className="font-semibold text-sand-900 text-lg">
                  {item.fear}
                </h3>
                <p className="mt-2 text-sand-600">→ {item.response}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-sand-700 mb-4">
            Мы разбираем ваши страхи по одному
          </p>
          <Button size="lg" onClick={openQuiz}>
            Начать подбор — это бесплатно
          </Button>
          <p className="text-xs text-sand-500 mt-2">
            Консультация бесплатна
          </p>
        </div>
      </div>
    </section>
  );
}
