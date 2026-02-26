import Link from "next/link";
import { catalogPreview } from "@/content/site-content";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export function CatalogSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-sand-900 text-center mb-12">
          Каталог кондиционеров
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {catalogPreview.map((item) => (
            <Card key={item.slug} className="flex flex-col">
              <div className="aspect-video bg-sand-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-sand-400 text-xs">Фото: {item.brand} {item.series}</span>
              </div>
              <h3 className="font-semibold text-sand-900">{item.brand} {item.series}</h3>
              <p className="text-sm text-sand-600 mt-1">
                {item.power} • {item.area}
              </p>
              <p className="text-xs text-sand-500 mt-1">{item.features.join(", ")}</p>
              <Link href="/catalog" className="mt-4">
                <Button variant="outline" size="sm">Рассчитать стоимость</Button>
              </Link>
            </Card>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/catalog">
            <Button size="lg">Смотреть все модели</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
