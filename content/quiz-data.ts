export type QuizAnswer = string;

export const quizSteps = [
  {
    id: "room_type",
    question: "Для какого помещения подбираем кондиционер?",
    options: [
      "Квартира (комната)",
      "Квартира (несколько комнат)",
      "Частный дом",
      "Офис / коммерческое помещение",
      "Новостройка (ещё строится / недавно сдана)",
    ],
  },
  {
    id: "area",
    question: "Какова площадь помещения?",
    options: [
      "До 20 м²",
      "20–35 м²",
      "35–50 м²",
      "50–70 м²",
      "Более 70 м² (или несколько зон)",
    ],
  },
  {
    id: "floor",
    question: "На каком этаже находится помещение и есть ли доступ к улице для внешнего блока?",
    options: [
      "1–3 этаж, доступ есть",
      "4–9 этаж",
      "10+ этаж / высотка",
      "Частный дом / своя территория",
    ],
  },
  {
    id: "windows",
    question: "Сколько окон в помещении и с какой они стороны?",
    options: [
      "1 окно, теневая сторона",
      "1–2 окна, солнечная сторона",
      "3+ окна / много солнца",
      "Не знаю",
    ],
  },
  {
    id: "timing",
    question: "Когда планируете установку?",
    options: [
      "Как можно скорее (в течение 1–2 недель)",
      "В течение месяца",
      "Планирую на следующий сезон",
      "Пока только узнаю цены",
    ],
  },
  {
    id: "budget",
    question: "Есть ли предпочтения по бюджету?",
    options: [
      "Хочу оптимальное соотношение цена/качество",
      "Готов рассмотреть варианты премиум-класса",
      "Важно уложиться в минимум",
      "Не определился, хочу совет мастера",
    ],
  },
];

export type PriceRange = {
  min: number;
  max: number;
  label: string;
};

const areaToPrice: Record<string, PriceRange> = {
  "До 20 м²": { min: 35000, max: 55000, label: "от 35 000 до 55 000 ₽ под ключ" },
  "20–35 м²": { min: 45000, max: 75000, label: "от 45 000 до 75 000 ₽ под ключ" },
  "35–50 м²": { min: 60000, max: 95000, label: "от 60 000 до 95 000 ₽ под ключ" },
  "50–70 м²": { min: 80000, max: 130000, label: "от 80 000 до 130 000 ₽ под ключ" },
  "Более 70 м² (или несколько зон)": {
    min: 100000,
    max: 0,
    label: "от 100 000 ₽ — точную стоимость рассчитает мастер",
  },
};

export function getPriceRange(answers: Record<string, QuizAnswer>): PriceRange {
  const area = answers.area;
  const budget = answers.budget;
  const base = areaToPrice[area] || areaToPrice["20–35 м²"];

  if (budget === "Готов рассмотреть варианты премиум-класса") {
    const premiumMin = Math.round(base.min * 1.2);
    const premiumMax = base.max ? Math.round(base.max * 1.3) : 0;
    return {
      min: premiumMin,
      max: premiumMax,
      label: base.max
        ? `от ${premiumMin.toLocaleString("ru-RU")} до ${premiumMax.toLocaleString("ru-RU")} ₽ под ключ (премиум)`
        : `от ${premiumMin.toLocaleString("ru-RU")} ₽ под ключ — точную стоимость рассчитает мастер`,
    };
  }

  return base;
}

export function getQuizResultText(answers: Record<string, QuizAnswer>): {
  summary: string;
  models: string[];
} {
  const roomType = answers.room_type || "Квартира (комната)";
  const area = answers.area || "20–35 м²";
  const budget = answers.budget || "Хочу оптимальное соотношение цена/качество";

  const roomLabel =
    roomType === "Квартира (комната)"
      ? "квартиру (комнату)"
      : roomType === "Квартира (несколько комнат)"
        ? "квартиру с несколькими комнатами"
        : roomType === "Частный дом"
          ? "частный дом"
          : roomType === "Офис / коммерческое помещение"
            ? "офис или коммерческое помещение"
            : "новостройку";

  const classLabel =
    budget === "Готов рассмотреть варианты премиум-класса"
      ? "премиум-класса (Daikin, Mitsubishi Electric)"
      : budget === "Важно уложиться в минимум"
        ? "эконом-сегмента (Ballu, бюджетные Gree)"
        : "оптимального соотношения цена/качество (Gree, Ballu, Daikin)";

  const summary = `Для ${roomLabel}, площадью ${area}, рекомендуем кондиционер ${classLabel}.`;

  const models =
    budget === "Готов рассмотреть варианты премиум-класса"
      ? ["Daikin FTXM-R", "Mitsubishi Electric MSZ-LN"]
      : budget === "Важно уложиться в минимум"
        ? ["Ballu BSWI-09", "Gree Bora"]
        : ["Gree U Crown", "Ballu BSAI-12", "Daikin FTXB-A"];

  return { summary, models };
}
