"use client";

import { useRef, useCallback } from "react";
import { TELEGRAM_LINK } from "@/content/offer-data";
import { TariffSelectProvider } from "./TariffSelectContext";
import { OfferHero } from "./OfferHero";
import { OfferContext } from "./OfferContext";
import { OfferDeliverables } from "./OfferDeliverables";
import { OfferTariffs } from "./OfferTariffs";
import { OfferProcess } from "./OfferProcess";
import { OfferGuarantees } from "./OfferGuarantees";
import { OfferExamples } from "./OfferExamples";
import { OfferFAQ } from "./OfferFAQ";
import { OfferFinalCTA } from "./OfferFinalCTA";

export function OfferPageClient() {
  const tariffsRef = useRef<HTMLElement>(null);

  const scrollToTariffs = useCallback(() => {
    tariffsRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const scrollToForm = useCallback(() => {
    document.getElementById("final")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <TariffSelectProvider onScrollToForm={scrollToForm}>
      <div className="min-h-screen bg-sand-50">
        {/* Sticky CTA — mobile */}
        <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-sand-200 py-3 px-4 flex gap-3 safe-area-pb">
          <a
            href={TELEGRAM_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-3 rounded-lg bg-[#0088cc] text-white font-semibold text-center text-sm"
          >
            Telegram
          </a>
          <button
            type="button"
            onClick={scrollToTariffs}
            className="flex-1 py-3 rounded-lg bg-terracotta-500 text-white font-semibold text-sm"
          >
            Тарифы
          </button>
        </div>

        <main className="pb-24 md:pb-0">
          <OfferHero onScrollToTariffs={scrollToTariffs} />
          <OfferContext />
          <OfferDeliverables />
          <section ref={tariffsRef} id="tariffs">
            <OfferTariffs />
          </section>
          <OfferProcess />
          <OfferGuarantees />
          <OfferExamples />
          <OfferFAQ />
          <OfferFinalCTA />
        </main>
      </div>
    </TariffSelectProvider>
  );
}
