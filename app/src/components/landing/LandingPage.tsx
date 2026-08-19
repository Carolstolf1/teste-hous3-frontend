import { BenefitsSection } from "@/components/landing/BenefitsSection";
import { CtaSection, Footer } from "@/components/landing/CtaSection";
import { CyberSection } from "@/components/landing/CyberSection";
import { Header, Hero } from "@/components/landing/Header";
import { JourneySection } from "@/components/landing/JourneySection";
import { ServicesSection } from "@/components/landing/ServicesSection";
import { SquadsSection } from "@/components/landing/SquadsSection";
import { StatsSection } from "@/components/landing/StatsSection";
import { TestimonialSection } from "@/components/landing/TestimonialSection";

export function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StatsSection />
        <JourneySection />
        <ServicesSection />
        <SquadsSection />
        <CyberSection />
        <BenefitsSection />
        <TestimonialSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
