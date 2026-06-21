import { AnalysisSection } from "./sections/AnalysisSection";
import { ComparisonSection } from "./sections/ComparisonSection";
import { FaqSection } from "./sections/FaqSection";
import { FeatureStrip } from "./sections/FeatureStrip";
import { FeaturesGrid } from "./sections/FeaturesGrid";
import { FinalCta } from "./sections/FinalCta";
import { ImproveSection } from "./sections/ImproveSection";
import { PricingPreview } from "./sections/PricingPreview";
import { PrivacySection } from "./sections/PrivacySection";
import { ProblemSection } from "./sections/ProblemSection";

export function HomeSections() {
  return (
    <>
      <FeatureStrip />
      <ProblemSection />
      <AnalysisSection />
      <ComparisonSection />
      <ImproveSection />
      <FeaturesGrid />
      <PrivacySection />
      <PricingPreview />
      <FaqSection />
      <FinalCta />
    </>
  );
}
