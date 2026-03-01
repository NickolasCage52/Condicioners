"use client";

import { useState, useRef, useEffect } from "react";
import { bonus } from "@/data/pricingData";
import { useTariffSelect } from "./TariffSelectContext";

function formatPrice(n: number) {
  return n.toLocaleString("ru-RU") + " ₽";
}

export function BonusReveal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollToForm } = useTariffSelect();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCta = () => {
    scrollToForm();
  };

  return (
    <div
      ref={containerRef}
      className={`mt-12 rounded-xl border border-sand-200 overflow-hidden transition-all duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <button
        type="button"
        onClick={() => setIsOpen((p) => !p)}
        className="w-full px-6 py-4 flex items-center justify-between gap-4 bg-sand-50 hover:bg-sand-100 transition-colors text-left"
        aria-expanded={isOpen}
      >
        <span className="font-medium text-sand-800">
          🎁 {isOpen ? "Секретный бонус" : "Есть кое-что ещё..."}
        </span>
        <span className="text-sand-500 text-2xl leading-none">
          {isOpen ? "−" : "+"}
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-6 pt-2 bg-amber-50/50 border-t border-sand-100">
            <h4 className="font-semibold text-sand-900 mb-2">{bonus.title}</h4>
            <p className="text-sand-700 font-medium mb-1">{bonus.item}</p>
            <p className="text-terracotta-600 font-bold mb-3">
              {formatPrice(bonus.originalPrice)} → {formatPrice(bonus.discountedPrice)}
            </p>
            <p className="text-sand-600 text-sm mb-4">{bonus.description}</p>
            <button
              type="button"
              onClick={handleCta}
              className="px-5 py-2.5 rounded-lg bg-terracotta-500 text-white font-medium hover:bg-terracotta-600 transition-colors"
            >
              Хочу с бонусом →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
