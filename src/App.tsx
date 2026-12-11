import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroIntro } from './components/HeroIntro';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseMeSection } from './components/WhyChooseMeSection';
import { WorkSection } from './components/WorkSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar visible />

      <main>
        <HeroIntro />

        <div className="divide-y divide-slate-200/60">
          <ServicesSection />
          <WorkSection />
          <HowItWorksSection />
          <PricingSection />
          <WhyChooseMeSection />
          <ContactSection />
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
