const steps = [
  { n: 1, title: "Аналитика и согласование", desc: "Уточнение требований, приоритетов, согласование этапов и сроков. Контрольная точка: утверждённый бриф." },
  { n: 2, title: "Структура и прототип", desc: "Архитектура страниц, прототипирование, формирование УТП. Получаете: утверждённый прототип." },
  { n: 3, title: "Дизайн", desc: "Продающий дизайн под выбранный тариф (стандарт / стандарт+ / премиум). Получаете: макеты для согласования." },
  { n: 4, title: "Разработка", desc: "Верстка, адаптация, анимации, интеграции (Telegram, формы). Получаете: рабочий сайт на тестовом домене." },
  { n: 5, title: "Наполнение и SEO", desc: "Копирайтинг, подбор визуалов, SEO-оптимизация, метрики. Получаете: наполненный контент." },
  { n: 6, title: "Запуск", desc: "Размещение, тестирование, обучение. Получаете: готовый сайт в эксплуатации." },
  { n: 7, title: "Поддержка (по тарифу)", desc: "Ежемесячное продление — контекст, SEO, аналитика. Уточняется в договоре." },
];

export function OfferProcess() {
  return (
    <section className="py-16 md:py-20 bg-sand-50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-sand-900 mb-4">
          Как мы сделаем
        </h2>
        <p className="text-sand-600 mb-10">
          Прозрачный план. На каждом этапе — согласование и результат.
        </p>
        <div className="space-y-6">
          {steps.map((s) => (
            <div key={s.n} className="flex gap-5 p-5 rounded-xl bg-white border border-sand-200">
              <span className="flex-shrink-0 w-12 h-12 rounded-full bg-terracotta-500 text-white flex items-center justify-center font-bold">
                {s.n}
              </span>
              <div>
                <h3 className="font-semibold text-sand-900">{s.title}</h3>
                <p className="text-sand-600 text-sm mt-1">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
