import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/content/site-content";

export const metadata: Metadata = {
  title: "О компании ТермоРай",
  description:
    "16 лет на рынке кондиционеров в Новороссийске. Daikin, Gree, Ballu. Профессиональный монтаж, гарантия, надёжность.",
};

export default function AboutPage() {
  return (
    <div className="py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-sand-900 mb-6">
          О компании ТермоРай
        </h1>
        <div className="prose prose-sand max-w-none space-y-6 text-sand-700">
          <p>
            ТермоРай работает на рынке кондиционирования с {siteConfig.foundingYear} года.
            За это время мы установили сотни кондиционеров в Новороссийске и
            Краснодарском крае — в квартирах, частных домах, офисах и
            коммерческих помещениях. Знаем климат Кубани, особенности новостроек
            и потребности наших клиентов.
          </p>
          <p>
            Мы не гонимся за количеством — для нас важно качество. Аттестованные
            мастера, профессиональный инструмент, материалы от надёжных
            поставщиков. Работаем с брендами Daikin, Gree, Ballu и другими.
            Гарантия на монтаж 1 год, на оборудование — по условиям
            производителя. Если сомневаетесь — позвоните или напишите в
            Telegram, мы с радостью ответим на вопросы.
          </p>
        </div>
        <div className="mt-10 flex gap-4">
          <Link href="/contacts">
            <Button size="lg">Связаться с нами</Button>
          </Link>
          <Link href="/catalog">
            <Button variant="outline" size="lg">Каталог</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
