export function VideoSection() {
  return (
    <section className="py-16 lg:py-24 bg-sand-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-sand-900 text-center mb-4">
          Посмотрите — мы ничего не скрываем
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group relative aspect-video bg-sand-200 rounded-xl overflow-hidden cursor-pointer hover:bg-sand-300 transition-colors">
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-terracotta-500 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <span className="mt-3 text-sand-700 font-medium">Владелец о компании и подходе к работе</span>
            </div>
          </div>
          <div className="group relative aspect-video bg-sand-200 rounded-xl overflow-hidden cursor-pointer hover:bg-sand-300 transition-colors">
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-terracotta-500 ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <span className="mt-3 text-sand-700 font-medium">Процесс монтажа от A до Z</span>
            </div>
          </div>
        </div>
        <p className="text-sand-600 text-center mt-6">
          Смотрите, как работают наши мастера, прежде чем принять решение
        </p>
      </div>
    </section>
  );
}
