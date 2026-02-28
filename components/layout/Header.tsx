"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/content/site-content";
import { useQuiz } from "@/components/HomeQuizProvider";

const navItems = [
  { href: "/offer", label: "КП" },
  { href: "/services/installation", label: "Услуги" },
  { href: "/#packages", label: "Пакеты" },
  { href: "/about", label: "О нас" },
  { href: "/cases", label: "Кейсы" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contacts", label: "Контакты" },
];

export function Header() {
  const { openQuiz } = useQuiz();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-sand-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-terracotta-600">
              ТермоРай
            </span>
            <span className="hidden sm:block text-sm text-sand-600 max-w-[140px]">
              Кондиционеры в Новороссийске — под ключ
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sand-700 hover:text-accent transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${siteConfig.phoneRaw.replace(/\s/g, "")}`}
              className="hidden sm:block text-sand-800 font-semibold hover:text-accent transition-colors"
              data-calltracking="header-phone"
            >
              {siteConfig.phone}
            </a>
            <Button
              size="sm"
              onClick={openQuiz}
              className="hidden sm:inline-flex"
            >
              Подобрать кондиционер
            </Button>
            <a
              href={siteConfig.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-[#0088cc]/10 hover:bg-[#0088cc]/20 transition-colors"
              aria-label="Написать в Telegram"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
              </svg>
            </a>
            <button
              type="button"
              className="md:hidden p-2 rounded-lg hover:bg-sand-100"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Меню"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="md:hidden py-4 border-t border-sand-200 flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-2 text-sand-700 hover:text-accent"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`tel:${siteConfig.phoneRaw.replace(/\s/g, "")}`}
              className="py-2 font-semibold"
              data-calltracking="header-phone"
            >
              {siteConfig.phone}
            </a>
            <Button
              size="md"
              onClick={() => {
                openQuiz();
                setMobileOpen(false);
              }}
              className="w-full mt-2"
            >
              Подобрать кондиционер
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
