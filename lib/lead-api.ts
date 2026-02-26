/**
 * URL для отправки заявок.
 * Для GitHub Pages (статический хостинг) используйте NEXT_PUBLIC_LEAD_WEBHOOK_URL —
 * например, Formspree: https://formspree.io/f/xxxxx
 * Для Vercel/Node — оставьте пустым, тогда используется /api/lead
 */
export function getLeadApiUrl(): string {
  const url = process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL;
  if (url) return url;
  return "/api/lead";
}
