import { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/content/site-content";
import { homePackages } from "@/content/tariff-data";
import { processSteps } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Коммерческое предложение | ТермоРай",
  description:
    "Коммерческое предложение: кондиционеры под ключ в Новороссийске. Продажа, монтаж, обслуживание. 16 лет опыта. Daikin, Gree, Ballu.",
};

export default function KpPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
      {/* Заголовок документа */}
      <header className="mb-16">
        <p className="text-terracotta-600 font-semibold text-sm uppercase tracking-wide mb-2">
          ТермоРай — Коммерческое предложение
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-sand-900 mb-2">
          Кондиционеры под ключ в Новороссийске
        </h1>
        <p className="text-sand-600">
          Продажа, профессиональная установка, обслуживание и ремонт. Daikin, Gree, Ballu.
        </p>
      </header>

      {/* Hero — главный оффер */}
      <section className="mb-20">
        <h2 className="text-3xl sm:text-4xl font-bold text-sand-900 mb-4">
          От подбора до гарантии — всё в одном окне
        </h2>
        <p className="text-lg text-sand-600 mb-8">
          Единый цикл: бесплатная консультация, подбор модели под площадь, доставка, монтаж, 
          фото/видео-отчёт. Гарантия на монтаж 1 год. Без скрытых доплат.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-terracotta-500 text-white font-semibold hover:bg-terracotta-600 transition-colors"
          >
            Перейти на сайт
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <a
            href={siteConfig.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-4 rounded-xl border-2 border-sand-300 text-sand-800 font-semibold hover:border-terracotta-400 hover:bg-terracotta-50 transition-colors"
          >
            Обсудить в Telegram
          </a>
        </div>
        <p className="mt-6">
          <a href="#tariffs" className="text-terracotta-600 font-medium hover:underline">
            Узнать больше ↓
          </a>
        </p>
      </section>

      {/* Проблема сейчас */}
      <section className="mb-20" id="problem">
        <h2 className="text-2xl font-bold text-sand-900 mb-6">
          Проблема сейчас
        </h2>
        <div className="grid sm:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold text-sand-800 mb-3">Сейчас — риски</h3>
            <ul className="space-y-2 text-sand-600">
              <li>• Боитесь переплатить — цены везде разные, непонятно</li>
              <li>• Кривой монтаж — утечки, сквозняки, шум</li>
              <li>• Сломается через сезон — кто чинить будет?</li>
              <li>• Долго ждать — в сезон очередь, непонятные сроки</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-sand-800 mb-3">Что меняется с ТермоРай</h3>
            <ul className="space-y-2 text-sand-600">
              <li>• Честный подбор под метраж и бюджет</li>
              <li>• Аттестованные мастера, фото/видео каждого этапа</li>
              <li>• Гарантия на монтаж 1 год + на оборудование</li>
              <li>• Типовой монтаж часто до 2 часов, расписание согласуем</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Как это работает */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-sand-900 mb-6">
          Как это работает
        </h2>
        <p className="text-sand-600 mb-8">
          Простой поток: заявка → консультация → доставка → монтаж → гарантия.
        </p>
        <div className="space-y-6">
          {processSteps.map((step, i) => (
            <div key={i} className="flex gap-4 p-4 rounded-xl bg-sand-50 border border-sand-200">
              <span className="flex-shrink-0 w-10 h-10 rounded-full bg-terracotta-500 text-white flex items-center justify-center font-bold text-lg">
                {step.step}
              </span>
              <div>
                <h3 className="font-semibold text-sand-900">{step.title}</h3>
                <p className="text-sand-600 text-sm mt-1">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Тарифы */}
      <section className="mb-20" id="tariffs">
        <h2 className="text-2xl font-bold text-sand-900 mb-2">
          Тарифы
        </h2>
        <p className="text-sand-600 mb-8">
          Выберите пакет под ваши задачи. Стоимость рассчитывается индивидуально — без скрытых доплат.
        </p>
        <div className="grid sm:grid-cols-3 gap-6">
          {homePackages.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-xl border-2 border-sand-200 p-6 hover:border-terracotta-300 transition-colors"
            >
              {pkg.badge && (
                <span className="inline-block px-3 py-1 rounded-full bg-terracotta-100 text-terracotta-700 text-xs font-medium mb-4">
                  {pkg.badge}
                </span>
              )}
              <h3 className="text-xl font-bold text-sand-900 mb-2">{pkg.name}</h3>
              <p className="text-sand-600 text-sm mb-4">{pkg.forWhom}</p>
              <ul className="space-y-2 mb-6">
                {pkg.includes.map((item) => (
                  <li key={item} className="flex gap-2 text-sand-700 text-sm">
                    <span className="text-green-600">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-sm font-semibold text-sand-900 mb-4">
                Стоимость рассчитывается индивидуально
              </p>
              <Link
                href="/"
                className="block w-full text-center py-3 rounded-lg bg-terracotta-500 text-white font-medium hover:bg-terracotta-600 transition-colors"
              >
                {pkg.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Гарантии */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-sand-900 mb-6">
          Гарантии
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="p-4 rounded-xl bg-sand-50 border border-sand-200">
            <h3 className="font-semibold text-sand-900">Гарантия на монтаж 1 год</h3>
            <p className="text-sand-600 text-sm mt-1">
              Если возникнут проблемы по нашей вине — устраним бесплатно.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-sand-50 border border-sand-200">
            <h3 className="font-semibold text-sand-900">Фото/видео-отчёт</h3>
            <p className="text-sand-600 text-sm mt-1">
              Вы видите весь процесс монтажа, даже если не присутствуете.
            </p>
          </div>
        </div>
      </section>

      {/* Почему мы */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-sand-900 mb-6">
          Почему ТермоРай
        </h2>
        <ul className="space-y-3">
          <li className="flex gap-3">
            <span className="text-terracotta-500 font-bold">16 лет</span>
            <span className="text-sand-700">в Новороссийске. Знаем климат Кубани и специфику новостроек.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-terracotta-500 font-bold">Daikin, Gree, Ballu</span>
            <span className="text-sand-700">— работаем с проверенными брендами.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-terracotta-500 font-bold">Бесплатная доставка</span>
            <span className="text-sand-700">при покупке кондиционера у нас.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-terracotta-500 font-bold">~80%</span>
            <span className="text-sand-700">заявок превращаются в сделки — консультируем честно.</span>
          </li>
        </ul>
      </section>

      {/* Финальный CTA */}
      <section className="border-t border-sand-200 pt-12">
        <h2 className="text-2xl font-bold text-sand-900 mb-4">
          Готовы начать?
        </h2>
        <p className="text-sand-600 mb-8">
          Перейдите на сайт — пройдите подбор за 2 минуты или оставьте заявку. Мастер перезвонит в течение 2 часов.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-terracotta-500 text-white font-semibold hover:bg-terracotta-600 transition-colors"
          >
            Перейти на сайт
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <a
            href={siteConfig.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-4 rounded-xl border-2 border-sand-300 text-sand-800 font-semibold hover:border-terracotta-400 hover:bg-terracotta-50 transition-colors"
          >
            Обсудить в Telegram
          </a>
          <a
            href={`tel:${siteConfig.phoneRaw.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 px-6 py-4 text-sand-700 font-semibold hover:text-terracotta-600"
            data-calltracking="kp-phone"
          >
            {siteConfig.phone}
          </a>
        </div>
      </section>
    </article>
  );
}
