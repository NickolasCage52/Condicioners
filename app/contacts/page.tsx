import { Metadata } from "next";
import { siteConfig } from "@/content/site-content";
import { LeadForm } from "@/components/forms/LeadForm";

export const metadata: Metadata = {
  title: "Контакты ТермоРай",
  description:
    "Свяжитесь с нами: телефон, Telegram, форма обратной связи. Новороссийск.",
};

export default function ContactsPage() {
  return (
    <div className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-sand-900 mb-6">Контакты</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-sand-500">Телефон</p>
                <a
                  href={`tel:${siteConfig.phoneRaw.replace(/\s/g, "")}`}
                  className="text-xl font-semibold text-accent hover:underline"
                  data-calltracking="main-phone"
                >
                  {siteConfig.phone}
                </a>
              </div>
              <div>
                <p className="text-sm font-medium text-sand-500">Telegram</p>
                <a
                  href={siteConfig.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent font-medium hover:underline"
                >
                  Написать в Telegram
                </a>
              </div>
              <div>
                <p className="text-sm font-medium text-sand-500">Адрес</p>
                <p className="text-sand-700">{siteConfig.address}</p>
              </div>
            </div>
            <div className="mt-8 aspect-video bg-sand-100 rounded-xl flex items-center justify-center">
              <span className="text-sand-500 text-sm">Карта Яндекс (embed)</span>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="font-semibold text-sand-900 mb-4">
              Форма обратной связи
            </h2>
            <LeadForm source="contacts" buttonText="Отправить" showArea={true} />
          </div>
        </div>
      </div>
    </div>
  );
}
