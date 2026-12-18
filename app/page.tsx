import { HeroSection } from "@/components/sections/HeroSection";
import { FinancialOverviewSection } from "@/components/sections/FinancialOverviewSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { ProductShowcaseSection } from "@/components/sections/ProductShowcaseSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { FinancialInsightsSection } from "@/components/sections/FinancialInsightsSection";
import { SecurityPrivacySection } from "@/components/sections/SecurityPrivacySection";
import { FaqSection } from "@/components/sections/FaqSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FinancialOverviewSection />
      <FeaturesSection />
      <ProductShowcaseSection />
      <HowItWorksSection />
      <FinancialInsightsSection />
      <SecurityPrivacySection />
      <FaqSection />
    </>
  );
}
