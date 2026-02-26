import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { QuizModal } from "@/components/quiz/QuizModal";
import { YandexMetrika } from "@/components/YandexMetrika";
import { Calltracking } from "@/components/Calltracking";
import { LocalBusinessSchema } from "@/components/LocalBusinessSchema";
import { HomeQuizProvider } from "@/components/HomeQuizProvider";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://termoray.ru"),
  title: {
    default: "Кондиционеры в Новороссийске — продажа и установка под ключ | ТермоРай",
    template: "%s | ТермоРай",
  },
  description:
    "Продажа и профессиональная установка кондиционеров в Новороссийске. Daikin, Gree, Ballu. Гарантия на монтаж 1 год. Бесплатная консультация и доставка. 16 лет опыта. Звоните!",
  openGraph: {
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <head>
        <LocalBusinessSchema />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <HomeQuizProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <QuizModal />
        </HomeQuizProvider>
        <YandexMetrika />
        <Calltracking />
      </body>
    </html>
  );
}
