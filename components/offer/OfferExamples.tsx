const examples = [
  { title: "Блок квиза", desc: "6 шагов подбора, прогресс-бар, финальная форма" },
  { title: "Карточка модели", desc: "Daikin, Gree, Ballu — без цены, CTA «Рассчитать»" },
  { title: "Блок доверия", desc: "16 лет, гарантия, доставка, фото/видео" },
  { title: "CTA-блок", desc: "Форма + Telegram + телефон" },
  { title: "Видео-блок", desc: "2 placeholder под ролики с владельцем" },
  { title: "Кейсы", desc: "4 карточки: квартира, дом, офис, ресторан" },
  { title: "Тарифные пакеты", desc: "3 карточки услуг: монтаж, под ключ, комплекс" },
  { title: "Процесс работы", desc: "5 шагов с иконками и описанием" },
];

export function OfferExamples() {
  return (
    <section className="py-16 md:py-20 bg-sand-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-sand-900 mb-4">
          Примеры решений
        </h2>
        <p className="text-sand-600 mb-10">
          Как будут выглядеть ключевые блоки на сайте.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {examples.map((ex, i) => (
            <div
              key={i}
              className="aspect-[4/3] rounded-xl bg-white border border-sand-200 flex flex-col justify-end p-4 hover:border-terracotta-200 transition-colors"
            >
              <div className="h-2/3 bg-sand-100 rounded-lg mb-3 flex items-center justify-center">
                <span className="text-sand-400 text-xs">Мокап</span>
              </div>
              <h3 className="font-semibold text-sand-900 text-sm">{ex.title}</h3>
              <p className="text-sand-600 text-xs mt-0.5">{ex.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
