import { useCallback, useEffect, useState } from 'react';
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
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [autostart] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  });

  const [navVisible, setNavVisible] = useState(() => reducedMotion || autostart);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleProgressChange = useCallback(
    (progress: number) => {
      const nextVisible = reducedMotion || autostart || progress >= 0.78;
      setNavVisible((prev) => (prev === nextVisible ? prev : nextVisible));
    },
    [autostart, reducedMotion]
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar visible={navVisible} />

      <main>
        <HeroIntro
          onProgressChange={handleProgressChange}
          reducedMotion={reducedMotion}
          autostart={autostart}
        />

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
