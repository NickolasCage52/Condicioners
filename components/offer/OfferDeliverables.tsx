const deliverables = [
  { title: "Витрина популярных моделей", desc: "Карточки Daikin, Gree, Ballu без фиксированных цен — CTA «Рассчитать стоимость»" },
  { title: "Квиз подбора", desc: "6 шагов: помещение, площадь, этаж, окна, сроки, бюджет → диапазон цены → форма лида" },
  { title: "Формы лидогенерации", desc: "Обратный звонок, заявка по тарифу, форма в футере. Валидация, отправка в Telegram" },
  { title: "Telegram + обратный звонок", desc: "Заявки в чат, дублирование по телефону. Опционально: бот с автоворонками" },
  { title: "SEO-структура", desc: "Title, description, schema.org, sitemap, семантические кластеры под гео" },
  { title: "Аналитика", desc: "Яндекс.Метрика, цели (квиз, форма, звонок), коллтрекинг (placeholder)" },
  { title: "Блоки доверия", desc: "Гарантии, процесс, отзывы, кейсы, видео-плейсхолдеры" },
  { title: "Адаптив", desc: "Mobile-first, sticky CTA на мобиле, быстрая загрузка" },
];

export function OfferDeliverables() {
  return (
    <section className="py-16 md:py-20 bg-sand-50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-sand-900 mb-4">
          Что будет на сайте
        </h2>
        <p className="text-sand-600 mb-10">
          Модули и функции, которые реально нужны для заявок на подбор и установку.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {deliverables.map((item, i) => (
            <div
              key={i}
              className="p-5 rounded-xl bg-white border border-sand-200 hover:border-terracotta-200 transition-colors"
            >
              <h3 className="font-semibold text-sand-900">{item.title}</h3>
              <p className="text-sand-600 text-sm mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
