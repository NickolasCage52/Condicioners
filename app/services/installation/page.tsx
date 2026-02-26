import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Установка кондиционера в Новороссийске под ключ — цена, условия",
  description:
    "Профессиональная установка кондиционеров в Новороссийске под ключ. Гарантия на монтаж 1 год. Типовой монтаж часто до 2 часов. Бесплатная консультация.",
};

export default function InstallationPage() {
  return (
    <div className="py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-sand-900 mb-6">
          Установка кондиционера в Новороссийске под ключ
        </h1>
        <div className="prose prose-sand max-w-none space-y-6 text-sand-700">
          <p>
            Мы предлагаем полный цикл установки кондиционера: доставка оборудования,
            монтаж внутреннего и внешнего блоков, подключение, заправка фреоном
            (при необходимости), проверка работы. Типовой монтаж настенной
            сплит-системы часто занимает до 2 часов — точное время зависит от
            особенностей объекта.
          </p>
          <h2 className="text-xl font-semibold text-sand-900">Что входит</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Доставка оборудования на объект</li>
            <li>Монтаж внутреннего и внешнего блоков</li>
            <li>Подключение коммуникаций</li>
            <li>Заправка фреоном (при необходимости)</li>
            <li>Проверка работы</li>
            <li>Фото/видео-отчёт</li>
          </ul>
          <h2 className="text-xl font-semibold text-sand-900">Что может потребоваться дополнительно</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Дополнительная трасса (свыше стандартной длины)</li>
            <li>Высотный монтаж (выше 2-го этажа)</li>
            <li>Штробление для закладки коммуникаций</li>
            <li>Балконная плита или усиленные крепления</li>
          </ul>
          <p>
            Все дополнительные работы согласуются заранее и включаются в смету.
            Никаких сюрпризов — вы знаете стоимость до начала работ.
          </p>
          <p>
            <strong>Гарантия на монтаж — 1 год.</strong> Если возникнут проблемы
            по нашей вине, устраним бесплатно.
          </p>
        </div>
        <div className="mt-10">
          <Link href="/contacts">
            <Button size="lg">Записаться на монтаж</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
