import { HeroSection } from "@/components/sections/HeroSection";
import { FinancialOverviewSection } from "@/components/sections/FinancialOverviewSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { ProductShowcaseSection } from "@/components/sections/ProductShowcaseSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { FinancialInsightsSection } from "@/components/sections/FinancialInsightsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { SecurityPrivacySection } from "@/components/sections/SecurityPrivacySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FinancialOverviewSection />
      <FeaturesSection />
      <ProductShowcaseSection />
      <HowItWorksSection />
      <FinancialInsightsSection />
      <TestimonialsSection />
      <SecurityPrivacySection />
      <FaqSection />
      <CTASection />
    </>
  );
}
