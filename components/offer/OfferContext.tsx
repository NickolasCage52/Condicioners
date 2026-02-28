export function OfferContext() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-sand-900 mb-8">
          Кому и зачем
        </h2>
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="font-semibold text-sand-900 text-lg mb-4">
              Целевая аудитория ТермоРай
            </h3>
            <ul className="space-y-2 text-sand-600">
              <li>• Физические лица — особенно новостройки (основной поток)</li>
              <li>• Взрослые люди, покупающие первый или второй кондиционер</li>
              <li>• Юрлица: офисы, магазины, рестораны (отдельные офферы)</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-sand-900 text-lg mb-4">
              Проблемы рынка — почему нужен сильный сайт
            </h3>
            <ul className="space-y-2 text-sand-600">
              <li>• Боится переплатить — неясные цены, сравнения</li>
              <li>• Кривой монтаж — нет доверия, нет доказательств</li>
              <li>• Сломается через сезон — нет гарантий, непонятно кто чинит</li>
              <li>• Долго ждать — в сезон очереди, нет прозрачности</li>
              <li>• Непонятно, что купить — нужен подбор под площадь</li>
            </ul>
          </div>
        </div>
        <p className="mt-8 text-sand-600">
          Сильный сайт снимает эти страхи: квиз подбора, гарантии, процесс работы,
          фото/видео-отчёт, честная консультация. Заявки приходят квалифицированные —
          конверсия у ТермоРай уже ~80%.
        </p>

        <div className="mt-12 p-6 rounded-xl bg-terracotta-50 border border-terracotta-200">
          <h3 className="font-semibold text-sand-900 mb-2">Почему сейчас</h3>
          <ul className="text-sand-700 text-sm space-y-1">
            <li>• Сезон спроса ближе к лету — сайт нужно запустить до пика</li>
            <li>• Цель: 60+ заявок в месяц — сарафанка и визитки не масштабируются</li>
            <li>• Конкуренты уже в онлайне: splitsistem, splitkuban, splitcomfort, luxholod</li>
            <li>• Отслеживаемый поток заявок — когда нанимаете менеджеров, всё под контролем</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
