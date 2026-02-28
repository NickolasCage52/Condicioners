export function OfferGuarantees() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-sand-900 mb-4">
          Гарантии и прозрачность
        </h2>
        <p className="text-sand-600 mb-10">
          Фиксируем в договоре. Без обещаний, которые нельзя выполнить.
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl bg-sand-50 border border-sand-200">
            <h3 className="font-semibold text-sand-900 mb-2">Состав работ</h3>
            <p className="text-sand-600 text-sm">
              Список deliverables по выбранному тарифу — в приложении к договору. Ничего лишнего и ничего недостающего.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-sand-50 border border-sand-200">
            <h3 className="font-semibold text-sand-900 mb-2">Сроки и этапы</h3>
            <p className="text-sand-600 text-sm">
              План-график с контрольными точками. Оплата поэтапно — по факту согласования этапа.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-sand-50 border border-sand-200">
            <h3 className="font-semibold text-sand-900 mb-2">Доступы</h3>
            <p className="text-sand-600 text-sm">
              Хостинг, домен, аналитика — доступы передаём. Исходники — по условиям договора.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-sand-50 border border-sand-200">
            <h3 className="font-semibold text-sand-900 mb-2">Исправления</h3>
            <p className="text-sand-600 text-sm">
              Выявленные недочёты в рамках оговорённого периода после сдачи — исправляем. Условия — в договоре.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
