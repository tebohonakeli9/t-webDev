import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/portfolio';
import { clamp, computeScrollProgress } from '../utils/heroMath';
import {
  computeActiveServiceCount,
  computeFirstCardSettleProgress,
  computeServiceCardUnfold,
  computeServiceListShiftY,
  type ServiceCardTarget,
} from '../utils/servicesStackMath';

function ServiceIcon({ id }: { id: string }) {
  switch (id) {
    case 'business-websites':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="15" rx="2.5" />
          <path d="M3 9h18" />
          <path d="M8 14h4" />
        </svg>
      );
    case 'landing-pages':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
          <path d="M12 12l8-4.5" />
          <path d="M12 12v9" />
          <path d="M12 12L4 7.5" />
        </svg>
      );
    case 'booking-contact':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2.5" />
          <path d="M8 3v4M16 3v4M3 10h18" />
          <path d="M8.5 15l2.2 2.2L15.5 13" />
        </svg>
      );
    case 'hosting-domain':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8" />
          <path d="M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
        </svg>
      );
    case 'maintenance-support':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    case 'ai-agents':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v3" />
          <circle cx="12" cy="2.5" r="0.8" fill="currentColor" stroke="none" />
          <rect x="4.5" y="6.5" width="15" height="12" rx="3.5" />
          <circle cx="9.25" cy="12" r="1.15" fill="currentColor" stroke="none" />
          <circle cx="14.75" cy="12" r="1.15" fill="currentColor" stroke="none" />
          <path d="M9.5 15.25h5" />
          <path d="M2.5 11.5v2M21.5 11.5v2" />
        </svg>
      );
  }
}

function ServiceCard({
  service,
  cardRef,
  zIndex,
  disableHoverTransform,
}: {
  service: ServiceItem;
  cardRef?: (el: HTMLDivElement | null) => void;
  zIndex?: number;
  disableHoverTransform?: boolean;
}) {
  const isAi = service.id === 'ai-agents';

  return (
    <div
      ref={cardRef}
      data-testid="service-card"
      className={`card-surface h-full p-5 sm:p-6 flex flex-col ${
        disableHoverTransform ? '!transition-none' : ''
      } ${
        isAi
          ? 'border border-[#7C3AED]/30 bg-gradient-to-br from-white via-white to-[#7C3AED]/[0.04]'
          : 'border border-slate-100'
      }`}
      style={{
        willChange: 'transform, opacity',
        zIndex,
      }}
    >
      <div className="flex items-center gap-3.5">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
            isAi
              ? 'bg-gradient-to-br from-[#7C3AED] to-[#2563EB] text-white shadow-[0_6px_16px_-4px_rgba(124,58,237,0.45)]'
              : 'bg-gradient-to-br from-[#2563EB]/10 to-[#06B6D4]/15 text-[#2563EB]'
          }`}
        >
          <ServiceIcon id={service.id} />
        </div>
        <h3
          className={`font-heading text-base sm:text-lg font-bold leading-snug ${
            isAi
              ? 'bg-gradient-to-r from-[#7C3AED] to-[#2563EB] bg-clip-text text-transparent'
              : 'text-[#0F172A]'
          }`}
        >
          {service.title}
        </h3>
      </div>

      <p className="mt-3 text-sm text-[#475569] leading-relaxed">
        {service.description}
      </p>
    </div>
  );
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  const targetsRef = useRef<ServiceCardTarget[]>([]);
  const viewportSizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });
  const progressRef = useRef(0);
  const lastStepRef = useRef(1);

  const [activeStep, setActiveStep] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const measureLayout = useCallback(() => {
    if (reducedMotion) return;
    const viewportEl = viewportRef.current;
    const listEl = listRef.current;
    if (!viewportEl || !listEl) return;

    listEl.style.transform = 'none';
    for (const card of cardRefs.current) {
      if (card) card.style.transform = 'none';
    }

    const vpRect = viewportEl.getBoundingClientRect();
    const listRect = listEl.getBoundingClientRect();
    viewportSizeRef.current = { width: vpRect.width, height: vpRect.height };

    const measured: ServiceCardTarget[] = [];
    for (let i = 0; i < SERVICES.length; i++) {
      const card = cardRefs.current[i];
      if (!card) continue;
      const rect = card.getBoundingClientRect();
      measured.push({
        restTop: rect.top - listRect.top,
        restBottom: rect.bottom - listRect.top,
        restCenterX: rect.left - listRect.left + rect.width / 2,
        restCenterY: rect.top - listRect.top + rect.height / 2,
        width: rect.width,
        height: rect.height,
      });
    }
    targetsRef.current = measured;
  }, [reducedMotion]);

  const applyFrame = useCallback(
    (progress: number) => {
      if (reducedMotion) return;
      const listEl = listRef.current;
      const targets = targetsRef.current;
      const vp = viewportSizeRef.current;
      if (!listEl || targets.length === 0 || vp.width === 0) return;

      const stackCenterX = vp.width / 2;
      const stackCenterY = vp.height * 0.42;
      const listShiftY = computeServiceListShiftY(targets, vp.height, progress);

      listEl.style.transform =
        Math.abs(listShiftY) < 0.2
          ? 'translate3d(0px, 0px, 0px)'
          : `translate3d(0px, ${listShiftY.toFixed(2)}px, 0px)`;

      // Card 0: centered at progress 0, settles into slot 0 as scrolling starts
      const settle0 = computeFirstCardSettleProgress(progress);
      const card0 = cardRefs.current[0];
      const t0 = targets[0];
      if (card0 && t0) {
        const dx0 = (stackCenterX - t0.restCenterX) * (1 - settle0);
        const dy0 = (stackCenterY - listShiftY - t0.restCenterY) * (1 - settle0);
        card0.style.opacity = '1';
        card0.style.transform =
          settle0 >= 0.999
            ? 'translate3d(0px, 0px, 0px) scale(1)'
            : `translate3d(${dx0.toFixed(2)}px, ${dy0.toFixed(2)}px, 0px) scale(1)`;
      }

      // Cards 1..5: hidden behind stack at progress 0, slide out sequentially into list
      for (let i = 1; i < SERVICES.length; i++) {
        const card = cardRefs.current[i];
        const ti = targets[i];
        const tPrev = targets[i - 1];
        if (!card || !ti || !tPrev) continue;

        const unfold = computeServiceCardUnfold(progress, i, SERVICES.length);
        const originX = stackCenterX * (1 - settle0) + tPrev.restCenterX * settle0;
        const originY =
          (stackCenterY - listShiftY) * (1 - settle0) +
          (tPrev.restCenterY + (i === 1 ? 0 : 12)) * settle0;

        const dx = (originX - ti.restCenterX) * (1 - unfold);
        const dy = (originY - ti.restCenterY) * (1 - unfold);
        const scale = 0.95 + 0.05 * unfold;

        card.style.opacity = unfold.toFixed(3);
        card.style.transform =
          unfold >= 0.999
            ? 'translate3d(0px, 0px, 0px) scale(1)'
            : `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0px) scale(${scale.toFixed(3)})`;
      }

      if (scrollHintRef.current) {
        const hintOpacity = 1 - clamp((progress - 0.8) / 0.14, 0, 1);
        scrollHintRef.current.style.opacity = hintOpacity.toFixed(3);
      }

      const nextStep = computeActiveServiceCount(progress, SERVICES.length);
      if (nextStep !== lastStepRef.current) {
        lastStepRef.current = nextStep;
        setActiveStep(nextStep);
      }
    },
    [reducedMotion]
  );

  useLayoutEffect(() => {
    if (reducedMotion) return;
    measureLayout();
    applyFrame(progressRef.current);
  }, [measureLayout, applyFrame, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    const updateProgress = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      progressRef.current = computeScrollProgress(
        window.scrollY,
        sectionTop,
        section.offsetHeight,
        window.innerHeight
      );
    };

    const handleResize = () => {
      measureLayout();
      updateProgress();
      applyFrame(progressRef.current);
    };

    updateProgress();

    let rafId = 0;
    const tick = () => {
      applyFrame(progressRef.current);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, [applyFrame, measureLayout, reducedMotion]);

  if (reducedMotion) {
    return (
      <section id="services" className="py-20 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2563EB]">Services</p>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
            Everything your business needs to get online cleanly.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-label="Services"
      className="relative"
      style={{ height: `${SERVICES.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 pt-16 sm:pt-20 pb-4 flex flex-col">
          {/* Header & progress indicator */}
          <div className="flex flex-wrap items-end justify-between gap-4 shrink-0">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-[#2563EB]">Services</p>
              <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] text-balance">
                Everything your business needs to get online cleanly.
              </h2>
            </div>

            <div className="flex items-center gap-4 text-xs sm:text-sm font-medium text-[#475569]">
              <span data-testid="services-progress-label" className="font-mono font-semibold text-[#0F172A] tabular-nums">
                {activeStep} of {SERVICES.length}
              </span>
              <div
                ref={scrollHintRef}
                className="inline-flex items-center gap-1.5 text-[#475569]"
                style={{ willChange: 'opacity' }}
              >
                <span>Scroll</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#2563EB] motion-safe:animate-bounce" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Card stack & unfolding list viewport */}
          <div
            ref={viewportRef}
            className="relative flex-1 min-h-0 mt-5 sm:mt-6 overflow-hidden"
          >
            <div
              ref={listRef}
              className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch"
              style={{ willChange: 'transform' }}
            >
              {SERVICES.map((service, index) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  disableHoverTransform
                  zIndex={SERVICES.length - index}
                  cardRef={(el) => {
                    cardRefs.current[index] = el;
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
