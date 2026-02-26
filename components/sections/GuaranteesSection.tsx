import { guarantees } from "@/content/site-content";

export function GuaranteesSection() {
  return (
    <section className="py-16 lg:py-24 bg-accent/5">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-sand-900 text-center mb-12">
          Наши обязательства перед вами
        </h2>
        <div className="space-y-6">
          {guarantees.map((g) => (
            <div key={g.title} className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-semibold text-sand-900">{g.title}</h3>
              <p className="mt-2 text-sand-600">{g.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
