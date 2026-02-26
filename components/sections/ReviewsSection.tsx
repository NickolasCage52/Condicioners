import { reviewsData } from "@/content/site-content";
import { Card } from "@/components/ui/Card";

export function ReviewsSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-sand-900 text-center mb-12">
          Что говорят наши клиенты
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviewsData.map((r, i) => (
            <Card key={i} className="flex flex-col">
              <div className="flex gap-1 mb-2">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <span key={j} className="text-amber-500">★</span>
                ))}
              </div>
              <p className="text-sand-600 text-sm flex-1">{r.text}</p>
              <p className="mt-4 font-medium text-sand-800">{r.name}</p>
              <p className="text-xs text-sand-500">{r.district}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
