import { Metadata } from "next";
import { OfferPageClient } from "@/components/offer/OfferPageClient";

export const metadata: Metadata = {
  title: "Коммерческое предложение: сайт ТермоРай",
  description:
    "Коммерческое предложение на разработку сайта для ТермоРай. 3 тарифа многостраничника: базовый, расширенный, полный. Заявки на подбор и установку кондиционеров. Новороссийск.",
};

export default function OfferPage() {
  return <OfferPageClient />;
}
