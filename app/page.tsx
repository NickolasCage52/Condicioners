import { HeroSection } from "@/components/sections/HeroSection";
import { PainFearsSection } from "@/components/sections/PainFearsSection";
import { VideoSection } from "@/components/sections/VideoSection";
import { AdvantagesSection } from "@/components/sections/AdvantagesSection";
import { TariffSection } from "@/components/sections/TariffSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { NewBuildingsSection } from "@/components/sections/NewBuildingsSection";
import { BusinessSection } from "@/components/sections/BusinessSection";
import { CasesSection } from "@/components/sections/CasesSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { GuaranteesSection } from "@/components/sections/GuaranteesSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { FAQSchema } from "@/components/FAQSchema";

export default function HomePage() {
  return (
    <>
      <FAQSchema />
      <HeroSection />
      <PainFearsSection />
      <VideoSection />
      <AdvantagesSection />
      <TariffSection />
      <ProcessSection />
      <NewBuildingsSection />
      <BusinessSection />
      <CasesSection />
      <ReviewsSection />
      <GuaranteesSection />
      <FAQSection />
      <FinalCTASection />
    </>
  );
}
