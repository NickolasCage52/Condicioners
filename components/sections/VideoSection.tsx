export function VideoSection() {
  return (
    <section className="py-16 lg:py-24 bg-sand-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-sand-900 text-center mb-4">
          Посмотрите, как мы работаем
        </h2>
        <p className="text-sand-600 text-center mb-12">
          Мы ничего не скрываем — смотрите сами
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="aspect-video bg-sand-200 rounded-xl flex items-center justify-center">
            <span className="text-sand-500 text-sm">Видео: Владелец о компании</span>
          </div>
          <div className="aspect-video bg-sand-200 rounded-xl flex items-center justify-center">
            <span className="text-sand-500 text-sm">Видео: Процесс монтажа</span>
          </div>
        </div>
      </div>
    </section>
  );
}
