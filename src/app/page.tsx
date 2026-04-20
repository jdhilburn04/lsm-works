import { HeroSection } from "@/components/sections/hero";
import { PromiseBar } from "@/components/sections/promise-bar";
import { TrustBadges } from "@/components/sections/trust-badges";
import { MethodologySection } from "@/components/sections/methodology";
import { ComparisonSection } from "@/components/sections/comparison";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { TestimonialCarousel } from "@/components/sections/testimonials";
import { ReviewSection } from "@/components/sections/reviews";
import { InsightsPreview } from "@/components/sections/insights-preview";
import { FinalCTA } from "@/components/sections/final-cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PromiseBar />
      <TrustBadges />
      <MethodologySection />
      <ComparisonSection />
      <PortfolioGrid />
      <TestimonialCarousel />
      <ReviewSection />
      <InsightsPreview />
      <FinalCTA />
    </>
  );
}
