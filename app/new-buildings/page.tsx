import { Metadata } from "next";
import { newBuildingsContent } from "@/content/site-content";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata: Metadata = {
  title: "Установка кондиционера в новостройке Новороссийск",
  description:
    "Установка кондиционеров в строящихся и сданных новостройках Новороссийска. Закладные, разводка, согласование с застройщиком.",
};

export default function NewBuildingsPage() {
  return (
    <div className="py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-sand-900 mb-6">
          {newBuildingsContent.h2}
        </h1>
        <div className="space-y-4 text-sand-600 mb-10">
          {newBuildingsContent.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="bg-white rounded-2xl p-8 shadow-lg max-w-md">
          <h2 className="font-semibold text-sand-900 mb-4">
            Оставить заявку для новостройки
          </h2>
          <LeadForm source="new-building" tag="новостройка" buttonText="Оставить заявку" showArea={true} />
        </div>
      </div>
    </div>
  );
}
