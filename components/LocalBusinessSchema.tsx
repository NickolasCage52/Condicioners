import { siteConfig } from "@/content/site-content";

const schema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name,
  description: "Продажа и установка кондиционеров в Новороссийске под ключ",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://termoray.ru",
  telephone: siteConfig.phoneRaw,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Новороссийск",
    addressRegion: "Краснодарский край",
    addressCountry: "RU",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "44.7234",
    longitude: "37.7684",
  },
  areaServed: ["Новороссийск", "Краснодарский край"],
  foundingDate: siteConfig.foundingYear,
  priceRange: "₽₽",
};

export function LocalBusinessSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
