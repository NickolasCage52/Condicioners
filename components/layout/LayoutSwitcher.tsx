"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { QuizModal } from "@/components/quiz/QuizModal";

export function LayoutSwitcher({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Только /offer — минимальный layout (презентация КП на разработку сайта)
  const isOfferPage = pathname === "/offer";

  if (isOfferPage) {
    return (
      <>
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-sand-200">
          <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
            <span className="text-lg font-bold text-terracotta-600">КП: Сайт ТермоРай</span>
            <div className="flex gap-3">
              <a
                href="#tariffs"
                className="px-4 py-2 rounded-lg border border-terracotta-500 text-terracotta-600 font-medium hover:bg-terracotta-50"
              >
                Тарифы
              </a>
              <Link
                href="/"
                className="px-5 py-2.5 rounded-lg bg-terracotta-500 text-white font-semibold hover:bg-terracotta-600 transition-colors"
              >
                Перейти на сайт →
              </Link>
            </div>
          </div>
        </header>
        <main className="min-h-screen">{children}</main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="pb-20 md:pb-0">{children}</main>
      <Footer />
      <QuizModal />
      <MobileStickyBar />
    </>
  );
}
