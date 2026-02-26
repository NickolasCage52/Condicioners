import { Metadata } from "next";
import { businessContent } from "@/content/site-content";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata: Metadata = {
  title: "Кондиционирование офисов и коммерческих помещений Новороссийск",
  description:
    "Кондиционеры для офисов, ресторанов, магазинов. Мультизональные системы, договор на обслуживание. Работаем с юрлицами.",
};

export default function BusinessPage() {
  return (
    <div className="py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-sand-900 mb-6">
          {businessContent.h2}
        </h1>
        <div className="space-y-4 text-sand-600 mb-10">
          {businessContent.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="bg-white rounded-2xl p-8 shadow-lg max-w-md">
          <h2 className="font-semibold text-sand-900 mb-4">
            Получить коммерческое предложение
          </h2>
          <LeadForm source="business" tag="бизнес" buttonText="Получить КП" showArea={true} />
        </div>
      </div>
    </div>
  );
}
