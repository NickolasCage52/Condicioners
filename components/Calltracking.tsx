"use client";

import Script from "next/script";

/**
 * Placeholder для коллтрекинга.
 * Вставить скрипт вашего провайдера (CallTouch, CoMagic и др.)
 * Телефоны с data-calltracking="main-phone" будут заменяться динамически.
 *
 * Установите NEXT_PUBLIC_CALLTRACKING_SCRIPT_URL в .env.local
 */
export function Calltracking() {
  const scriptUrl = process.env.NEXT_PUBLIC_CALLTRACKING_SCRIPT_URL;
  if (!scriptUrl) return null;

  return <Script src={scriptUrl} strategy="afterInteractive" />;
}
