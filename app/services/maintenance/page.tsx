import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Обслуживание и ремонт кондиционеров в Новороссийске",
  description:
    "Чистка, заправка фреоном, диагностика и ремонт кондиционеров в Новороссийске. Быстрый выезд мастера. Гарантия на работы.",
};

export default function MaintenancePage() {
  return (
    <div className="py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-sand-900 mb-6">
          Обслуживание и ремонт кондиционеров
        </h1>
        <div className="prose prose-sand max-w-none space-y-6 text-sand-700">
          <p>
            Рекомендуем обслуживать кондиционер 1–2 раза в год: перед сезоном и
            после. Чистка фильтров, проверка давления фреона, диагностика — всё
            это продлевает срок службы и сохраняет эффективность.
          </p>
          <h2 className="text-xl font-semibold text-sand-900">Обслуживание включает</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Чистка внутреннего блока и фильтров</li>
            <li>Проверка давления и заправка фреоном</li>
            <li>Диагностика работы</li>
          </ul>
          <h2 className="text-xl font-semibold text-sand-900">Ремонт</h2>
          <p>
            В случае поломки — оперативная диагностика и ремонт любой сложности.
            Запчасти от производителя. Выезд мастера в день обращения в рабочее
            время.
          </p>
        </div>
        <div className="mt-10">
          <Link href="/contacts">
            <Button size="lg">Узнать стоимость</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
