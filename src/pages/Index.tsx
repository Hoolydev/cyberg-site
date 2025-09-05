
import Hero from "../components/Hero";
import BenefitsSection from "../components/ui/BenefitsSection";

import SolutionsBySegment from "../components/ui/SolutionsBySegment";
import Features from "../components/Features";
import Testimonials from "../components/Testimonials";
import AutomationShowcase from "../components/AutomationShowcase";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import { HeroSection } from "../components/blocks/hero-section-1";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <BenefitsSection />

      <SolutionsBySegment />
      <Features />
      <Testimonials />
      <AutomationShowcase />
      {/* Removido: RobotShowcaseSection */}
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
