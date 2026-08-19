import { CtaSection, Footer } from "@/components/landing/CtaSection";
import { AwsBenefitsSection } from "@/components/landing/aws/AwsBenefitsSection";
import { AwsHeader, AwsHero } from "@/components/landing/aws/AwsHeader";
import { AwsMigrationSection } from "@/components/landing/aws/AwsMigrationSection";
import { AwsServicesSection } from "@/components/landing/aws/AwsServicesSection";
import { AwsStatsSection } from "@/components/landing/aws/AwsStatsSection";

export function AwsLandingPage() {
  return (
    <>
      <AwsHeader />
      <main>
        <AwsHero />
        <AwsStatsSection />
        <AwsServicesSection />
        <AwsMigrationSection />
        <AwsBenefitsSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
