"use client";

import { Button } from "@/components/ui/Button";
import { useQuiz } from "@/components/HomeQuizProvider";

export function QuizSection() {
  const { openQuiz } = useQuiz();
  return (
    <section className="py-16 lg:py-24 bg-accent/5">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-sand-900 mb-4">
          Не знаете, какой кондиционер подойдёт?
        </h2>
        <p className="text-sand-600 mb-8">
          Ответьте на 5 вопросов — получите рекомендацию и звонок мастера
        </p>
        <Button size="lg" onClick={openQuiz} className="text-lg px-10">
          Подобрать кондиционер бесплатно
        </Button>
      </div>
    </section>
  );
}
