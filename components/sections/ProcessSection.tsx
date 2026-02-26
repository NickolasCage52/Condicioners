"use client";

import { processSteps } from "@/content/site-content";
import { useQuiz } from "@/components/HomeQuizProvider";

export function ProcessSection() {
  const { openQuiz } = useQuiz();
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-sand-900 text-center mb-12">
          Как мы работаем — прозрачно и без сюрпризов
        </h2>
        <div className="space-y-8">
          {processSteps.map((step, i) => (
            <div key={step.step} className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center font-bold">
                {step.step}
              </div>
              <div>
                <h3 className="font-semibold text-sand-900 text-lg">{step.title}</h3>
                <p className="text-sand-600 mt-2">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <button
            type="button"
            onClick={openQuiz}
            className="text-accent font-semibold hover:underline"
          >
            Начать — это бесплатно →
          </button>
        </div>
      </div>
    </section>
  );
}
