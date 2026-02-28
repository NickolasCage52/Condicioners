/**
 * Данные тарифных пакетов ТермоРай
 * Без фиксации цен — только CTA «Рассчитать стоимость»
 */

export type TariffPackage = {
  id: string;
  name: string;
  badge?: string;
  forWhom: string;
  includes: string[];
  outcome: string;
  cta: string;
  ctaSource: string;
  riskClose: string[];
};

export const homePackages: TariffPackage[] = [
  {
    id: "basic",
    name: "Базовый монтаж",
    forWhom: "Покупают кондиционер самостоятельно или уже есть. Простая установка.",
    includes: [
      "Монтаж настенного кондиционера (типовой)",
      "Подключение и пусконаладка",
      "Вывод дренажа",
      "Проверка работы",
      "Базовые расходники",
    ],
    outcome: "Работающий кондиционер, установленный по стандартам",
    cta: "Узнать стоимость монтажа",
    ctaSource: "tariff-basic",
    riskClose: ["Гарантия на монтаж включена"],
  },
  {
    id: "turnkey",
    name: "Под ключ",
    badge: "⭐ Рекомендуем",
    forWhom: "Хотят купить кондиционер + установить без хлопот. Всё в одном окне.",
    includes: [
      "Подбор модели под площадь и задачи",
      "Бесплатная доставка",
      "Монтаж настенного кондиционера",
      "Пусконаладка и проверка",
      "Фото/видео-отчёт о монтаже",
      "Гарантия на монтаж 1 год",
    ],
    outcome: "Кондиционер под ключ — от подбора до первого включения",
    cta: "Подобрать кондиционер под мою квартиру",
    ctaSource: "quiz", // открывает квиз
    riskClose: ["Доставка включена", "Гарантия включена"],
  },
  {
    id: "complex",
    name: "Комплексное обслуживание",
    forWhom: "Юрлица, новостройки с несколькими зонами. Нужно обслуживание на сезон.",
    includes: [
      "Всё из пакета «Под ключ»",
      "Техническое обслуживание по договору",
      "Приоритетный выезд",
      "Документы для бухгалтерии",
    ],
    outcome: "Полный цикл: подбор, монтаж, сервис, документы",
    cta: "Запросить КП для бизнеса",
    ctaSource: "tariff-business",
    riskClose: ["Обслуживание по договору", "Документы для юрлиц"],
  },
];

export const businessPackages: TariffPackage[] = [
  {
    id: "business-basic",
    name: "Подбор и монтаж",
    forWhom: "Офис, магазин. Нужен монтаж под ключ без сервиса.",
    includes: [
      "Подбор оборудования под площадь",
      "Монтаж (настенные, кассетные, канальные)",
      "Документы для бухгалтерии",
    ],
    outcome: "Работающее кондиционирование, документы",
    cta: "Запросить КП",
    ctaSource: "tariff-business",
    riskClose: [],
  },
  {
    id: "business-full",
    name: "С обслуживанием",
    badge: "Полный цикл",
    forWhom: "Ресторан, отель, офис. Нужен договор на обслуживание.",
    includes: [
      "Всё из пакета «Подбор и монтаж»",
      "Обслуживание по договору",
      "Приоритетный выезд",
      "Запчасти и заправка",
    ],
    outcome: "Кондиционирование + сервис на сезон",
    cta: "Запросить КП для бизнеса",
    ctaSource: "tariff-business",
    riskClose: ["Договор на обслуживание"],
  },
];

/** Feature comparison: строки = опции, значение по пакетам */
export const featureComparison: {
  feature: string;
  basic: boolean | string;
  turnkey: boolean | string;
  complex: boolean | string;
}[] = [
  { feature: "Бесплатная консультация по телефону", basic: true, turnkey: true, complex: true },
  { feature: "Подбор модели под площадь и задачи", basic: false, turnkey: true, complex: true },
  { feature: "Доставка кондиционера", basic: false, turnkey: true, complex: true },
  { feature: "Монтаж настенного кондиционера", basic: true, turnkey: true, complex: true },
  { feature: "Пусконаладка и проверка", basic: true, turnkey: true, complex: true },
  { feature: "Вывод дренажной трубки", basic: true, turnkey: true, complex: true },
  { feature: "Крепление кабель-канала", basic: true, turnkey: true, complex: true },
  { feature: "Фото/видео-отчёт о монтаже", basic: false, turnkey: true, complex: true },
  { feature: "Гарантия на монтаж 1 год", basic: true, turnkey: true, complex: true },
  { feature: "Гарантия на оборудование", basic: true, turnkey: true, complex: true },
  { feature: "Техническое обслуживание", basic: false, turnkey: false, complex: true },
  { feature: "Обслуживание по договору (юрлица)", basic: false, turnkey: false, complex: true },
  { feature: "Документы для бухгалтерии", basic: false, turnkey: false, complex: true },
  { feature: "Приоритетный выезд", basic: false, turnkey: false, complex: true },
];

export const howToChooseScenarios = [
  {
    question: "У вас есть кондиционер, нужен только монтаж?",
    answer: "Базовый монтаж",
  },
  {
    question: "Хотите купить и поставить без хлопот?",
    answer: "Под ключ ⭐",
  },
  {
    question: "Офис, магазин или несколько зон?",
    answer: "Комплексное обслуживание",
  },
];
