import Link from "next/link";
import { casesData } from "@/content/site-content";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export function CasesSection() {
  return (
    <section className="py-16 lg:py-24 bg-sand-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-sand-900 text-center mb-12">
          Несколько работ из нашего портфолио
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {casesData.map((c) => (
            <Card key={c.title} className="flex flex-col">
              <div className="aspect-video bg-sand-200 rounded-lg flex items-center justify-center mb-4">
                <span className="text-sand-500 text-xs">Фото до/после</span>
              </div>
              <div className="flex gap-2">
                <span className="text-xs px-2 py-0.5 rounded bg-sand-200">{c.type}</span>
              </div>
              <h3 className="font-semibold text-sand-900 mt-2">{c.title}</h3>
              <p className="text-sm text-sand-600">{c.location} • {c.area}</p>
              <p className="text-sm text-sand-600">{c.model}</p>
              <p className="text-sm text-sand-500 mt-2">{c.description}</p>
              <Link href="/cases" className="mt-4 text-accent font-medium hover:underline text-sm">
                Подробнее →
              </Link>
            </Card>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/cases">
            <Button variant="outline" size="lg">Смотреть все работы</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
