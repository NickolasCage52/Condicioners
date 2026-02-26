import { Metadata } from "next";
import { casesData } from "@/content/site-content";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Наши работы — кейсы установки кондиционеров",
  description:
    "Примеры выполненных работ: квартиры, дома, офисы, рестораны. Новороссийск и Краснодарский край.",
};

export default function CasesPage() {
  return (
    <div className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-sand-900 mb-4">
          Наши работы
        </h1>
        <p className="text-sand-600 mb-10 max-w-2xl">
          Несколько примеров из нашего портфолио: квартиры в новостройках,
          частные дома, офисы и рестораны.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {casesData.map((c) => (
            <Card key={c.title} className="flex flex-col">
              <div className="aspect-video bg-sand-200 rounded-lg flex items-center justify-center mb-4">
                <span className="text-sand-500 text-xs">Фото до/после</span>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-sand-200 w-fit">
                {c.type}
              </span>
              <h2 className="font-semibold text-sand-900 mt-2">{c.title}</h2>
              <p className="text-sm text-sand-600">{c.location} • {c.area}</p>
              <p className="text-sm text-sand-600">{c.model}</p>
              <p className="text-sm text-sand-500 mt-2">{c.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
