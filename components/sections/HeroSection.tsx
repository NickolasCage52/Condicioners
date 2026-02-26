"use client";

import { Button } from "@/components/ui/Button";
import { heroContent } from "@/content/site-content";
import { siteConfig } from "@/content/site-content";
import { useQuiz } from "@/components/HomeQuizProvider";

export function HeroSection() {
  const { openQuiz } = useQuiz();
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sand-50 via-white to-terracotta-50/30">
      <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-5" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-sand-900 leading-tight">
            {heroContent.h1}
          </h1>
          <p className="mt-6 text-lg text-sand-600">{heroContent.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button size="lg" onClick={openQuiz}>
              {heroContent.ctaPrimary}
            </Button>
            <a href={`tel:${siteConfig.phoneRaw.replace(/\s/g, "")}`}>
              <Button variant="outline" size="lg">
                {heroContent.ctaSecondary}
              </Button>
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {heroContent.badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center px-4 py-2 rounded-full bg-white/80 border border-sand-200 text-sm font-medium text-sand-700 shadow-sm"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
        <div
          className="mt-12 lg:mt-0 lg:absolute lg:right-8 lg:top-1/2 lg:-translate-y-1/2 w-72 h-72 lg:w-96 lg:h-96 rounded-2xl bg-sand-200/50 flex items-center justify-center"
          aria-hidden
        >
          <span className="text-sand-400 text-sm">Изображение: современный интерьер с кондиционером</span>
        </div>
      </div>
    </section>
  );
}
