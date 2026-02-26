import { Metadata } from "next";
import Link from "next/link";
import { catalogPreview } from "@/content/site-content";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Купить кондиционер в Новороссийске — каталог кондиционеров",
  description:
    "Каталог кондиционеров Daikin, Gree, Ballu в Новороссийске. Профессиональный подбор и установка под ключ. Рассчитайте стоимость.",
};

const brands = ["Daikin", "Gree", "Ballu", "Toshiba", "Mitsubishi"];
const powers = ["До 20 м²", "20–35 м²", "35–50 м²", "50–70 м²", "70+ м²"];
const types = ["Настенный", "Кассетный", "Мульти-сплит"];

export default function CatalogPage() {
  return (
    <div className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-sand-900 mb-4">
          Купить кондиционер в Новороссийске
        </h1>
        <p className="text-sand-600 mb-8 max-w-2xl">
          Каталог кондиционеров Daikin, Gree, Ballu и других брендов. Подберём
          модель под вашу площадь и бюджет. Бесплатная консультация и расчёт
          стоимости под ключ.
        </p>

        <div className="flex flex-wrap gap-4 mb-8 p-4 bg-sand-50 rounded-xl">
          <div>
            <span className="text-sm font-medium text-sand-700 block mb-2">Бренд</span>
            <select className="px-3 py-2 rounded-lg border border-sand-200 text-sm">
              <option value="">Все</option>
              {brands.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>
          <div>
            <span className="text-sm font-medium text-sand-700 block mb-2">Мощность</span>
            <select className="px-3 py-2 rounded-lg border border-sand-200 text-sm">
              <option value="">Все</option>
              {powers.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
          <div>
            <span className="text-sm font-medium text-sand-700 block mb-2">Тип</span>
            <select className="px-3 py-2 rounded-lg border border-sand-200 text-sm">
              <option value="">Все</option>
              {types.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {catalogPreview.map((item) => (
            <Card key={item.slug} className="flex flex-col">
              <div className="aspect-video bg-sand-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-sand-400 text-xs">
                  Фото: {item.brand} {item.series}
                </span>
              </div>
              <h2 className="font-semibold text-sand-900">
                {item.brand} {item.series}
              </h2>
              <p className="text-sm text-sand-600 mt-1">
                {item.power} • {item.area}
              </p>
              <p className="text-xs text-sand-500 mt-1">{item.features.join(", ")}</p>
              <Link href="/contacts" className="mt-4">
                <Button variant="outline" size="sm">
                  Рассчитать стоимость
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
