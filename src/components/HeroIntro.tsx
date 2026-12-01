import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';
import {
  HEADLINE_WORDS,
  clamp,
  computeScrollProgress,
  computeWordProgress,
  easeOutCubic,
  generateCodeTokens,
  generateHeadlineScatterSpecs,
  getHeadlineScatterColor,
  type HeadlineScatterSpec,
} from '../utils/heroMath';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface HeroIntroProps {
  onProgressChange: (progress: number) => void;
  reducedMotion: boolean;
  autostart: boolean;
}

interface WordRectTarget {
  centerX: number;
  centerY: number;
}

export function HeroIntro({
  onProgressChange,
  reducedMotion,
  autostart,
}: HeroIntroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const wordSlotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const finalWordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tintWordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const codeWordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const brandLabelRef = useRef<HTMLParagraphElement>(null);
  const endContentRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  const targetsRef = useRef<WordRectTarget[]>([]);
  const scatterSpecsRef = useRef<HeadlineScatterSpec[]>([]);
  const progressRef = useRef(reducedMotion || autostart ? 1 : 0);
  const lastReportedRef = useRef<boolean>(reducedMotion || autostart);

  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  });

  const codeTokens = useMemo(() => generateCodeTokens(isMobile), [isMobile]);

  const waHref = buildWhatsAppUrl(
    CONTACT_INFO.whatsappDigits,
    CONTACT_INFO.defaultWhatsAppMessage
  );

  const measureFinalPositions = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const slots = wordSlotRefs.current;
    for (const slot of slots) {
      if (slot) {
        slot.style.transform = 'none';
      }
    }

    const stageRect = stage.getBoundingClientRect();
    const targets: WordRectTarget[] = [];

    for (let i = 0; i < HEADLINE_WORDS.length; i++) {
      const slot = slots[i];
      if (!slot) {
        targets.push({ centerX: stageRect.width / 2, centerY: stageRect.height / 2 });
        continue;
      }
      const rect = slot.getBoundingClientRect();
      targets.push({
        centerX: rect.left - stageRect.left + rect.width / 2,
        centerY: rect.top - stageRect.top + rect.height / 2,
      });
    }

    targetsRef.current = targets;
    scatterSpecsRef.current = generateHeadlineScatterSpecs(
      HEADLINE_WORDS.length,
      stageRect.width,
      stageRect.height
    );
  }, []);

  const applyFrame = useCallback(
    (progress: number, timeSeconds: number) => {
      const targets = targetsRef.current;
      const specs = scatterSpecsRef.current;
      const idleWeight = 1 - clamp(progress * 3.5, 0, 1);

      for (let i = 0; i < HEADLINE_WORDS.length; i++) {
        const slot = wordSlotRefs.current[i];
        const finalEl = finalWordRefs.current[i];
        const tintEl = tintWordRefs.current[i];
        const target = targets[i];
        const spec = specs[i];
        if (!slot || !target || !spec) continue;

        const wp = reducedMotion || autostart ? 1 : computeWordProgress(progress, i, HEADLINE_WORDS.length);
        const inv = 1 - wp;

        const floatX = Math.sin(timeSeconds * 0.9 + spec.floatPhase) * spec.floatAmpX * idleWeight;
        const floatY = Math.cos(timeSeconds * 0.75 + spec.floatPhase) * spec.floatAmpY * idleWeight;

        const dx = (spec.startX - target.centerX) * inv + floatX;
        const dy = (spec.startY - target.centerY) * inv + floatY;
        const rot = spec.startRotation * inv;
        const scale = spec.startScale + (1 - spec.startScale) * wp;

        slot.style.transform =
          inv < 0.001 && Math.abs(floatX) < 0.05 && Math.abs(floatY) < 0.05
            ? 'translate3d(0px, 0px, 0px) rotate(0deg) scale(1)'
            : `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0px) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;

        if (finalEl) {
          const finalOpacity = clamp((wp - 0.14) / 0.62, 0, 1);
          finalEl.style.opacity = finalOpacity.toFixed(3);
        }
        if (tintEl) {
          const tintOpacity = clamp(1 - wp * 1.45, 0, 1);
          tintEl.style.opacity = tintOpacity.toFixed(3);
        }
      }

      // Animate decorative scattered code tokens
      const codeFadeOut = easeOutCubic(clamp((progress - 0.08) / 0.54, 0, 1));
      for (let i = 0; i < codeTokens.length; i++) {
        const el = codeWordRefs.current[i];
        const token = codeTokens[i];
        if (!el || !token) continue;

        if (reducedMotion || autostart) {
          el.style.opacity = '0';
          continue;
        }

        const floatX = Math.sin(timeSeconds * token.floatSpeed + token.floatPhase) * token.floatAmpX * idleWeight;
        const floatY = Math.cos(timeSeconds * token.floatSpeed * 0.85 + token.floatPhase) * token.floatAmpY * idleWeight;
        const driftOut = codeFadeOut * 22;
        const scale = 1 - codeFadeOut * 0.28;
        const rot = token.rotationDeg + codeFadeOut * (i % 2 === 0 ? 12 : -12);
        const opacity = token.baseOpacity * (1 - codeFadeOut);

        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(${(floatX + (token.xPercent < 50 ? -driftOut : driftOut)).toFixed(2)}px, ${(floatY + (token.yPercent < 50 ? -driftOut : driftOut)).toFixed(2)}px, 0px) rotate(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      }

      // Brand label & end CTA reveal
      const brandOpacity = reducedMotion || autostart ? 1 : easeOutCubic(clamp((progress - 0.64) / 0.22, 0, 1));
      if (brandLabelRef.current) {
        brandLabelRef.current.style.opacity = brandOpacity.toFixed(3);
        brandLabelRef.current.style.transform = `translate3d(0px, ${((1 - brandOpacity) * 14).toFixed(2)}px, 0px)`;
      }

      const endOpacity = reducedMotion || autostart ? 1 : easeOutCubic(clamp((progress - 0.74) / 0.2, 0, 1));
      if (endContentRef.current) {
        endContentRef.current.style.opacity = endOpacity.toFixed(3);
        endContentRef.current.style.transform = `translate3d(0px, ${((1 - endOpacity) * 18).toFixed(2)}px, 0px)`;
        endContentRef.current.style.pointerEvents = endOpacity > 0.5 ? 'auto' : 'none';
      }

      if (scrollHintRef.current) {
        const hintOpacity = reducedMotion || autostart ? 0 : 1 - easeOutCubic(clamp((progress - 0.05) / 0.35, 0, 1));
        scrollHintRef.current.style.opacity = hintOpacity.toFixed(3);
        scrollHintRef.current.style.pointerEvents = hintOpacity > 0.15 ? 'auto' : 'none';
      }

      const shouldShowNav = reducedMotion || autostart || progress >= 0.78;
      if (shouldShowNav !== lastReportedRef.current) {
        lastReportedRef.current = shouldShowNav;
        onProgressChange(progress);
      }
    },
    [autostart, codeTokens, onProgressChange, reducedMotion]
  );

  useLayoutEffect(() => {
    measureFinalPositions();
    applyFrame(progressRef.current, 0);
  }, [measureFinalPositions, applyFrame, isMobile]);

  useEffect(() => {
    if (reducedMotion || autostart) {
      progressRef.current = 1;
      onProgressChange(1);
      applyFrame(1, 0);
      return;
    }

    const updateProgressFromScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const nextProgress = computeScrollProgress(
        window.scrollY,
        sectionTop,
        section.offsetHeight,
        window.innerHeight
      );
      progressRef.current = nextProgress;
      onProgressChange(nextProgress);
    };

    const handleResize = () => {
      const nextMobile = window.innerWidth < 768;
      if (nextMobile !== isMobile) {
        setIsMobile(nextMobile);
      }
      measureFinalPositions();
      updateProgressFromScroll();
    };

    updateProgressFromScroll();

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsedSeconds = (now - startTime) / 1000;
      applyFrame(progressRef.current, elapsedSeconds);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('scroll', updateProgressFromScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateProgressFromScroll);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, [applyFrame, autostart, isMobile, measureFinalPositions, onProgressChange, reducedMotion]);

  const handleSkipIntro = () => {
    const section = sectionRef.current;
    if (!section) return;
    const targetY = Math.max(0, section.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: targetY,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Introduction"
      data-testid="hero-section"
      className={
        reducedMotion || autostart
          ? 'relative min-h-[85vh] bg-gradient-to-b from-white via-[#F8FAFC] to-[#EFF6FF] flex items-center justify-center'
          : 'relative h-[220vh] md:h-[300vh]'
      }
    >
      <div
        ref={stageRef}
        className={
          reducedMotion || autostart
            ? 'relative w-full py-24 px-4 flex flex-col items-center justify-center overflow-hidden'
            : 'sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-gradient-to-b from-white via-[#F8FAFC] to-[#EFF6FF]'
        }
      >
        {/* Subtle atmospheric radial accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[#2563EB]/[0.06] blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[480px] h-[320px] rounded-full bg-[#06B6D4]/[0.06] blur-3xl" />
        </div>

        {/* Scattered decorative code words */}
        {!(reducedMotion || autostart) && (
          <div
            aria-hidden="true"
            data-testid="code-words-layer"
            className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          >
            {codeTokens.map((token, idx) => (
              <span
                key={token.id}
                ref={(el) => {
                  codeWordRefs.current[idx] = el;
                }}
                data-testid="code-word"
                className="absolute font-mono font-semibold whitespace-nowrap -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${token.xPercent}%`,
                  top: `${token.yPercent}%`,
                  fontSize: `${token.fontSizePx}px`,
                  color: token.color,
                  opacity: token.baseOpacity,
                  willChange: 'transform, opacity',
                }}
              >
                {token.label}
              </span>
            ))}
          </div>
        )}

        {/* Center assembled sentence stage */}
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center">
          <p
            ref={brandLabelRef}
            className="mb-4 text-sm sm:text-base font-bold tracking-wide text-[#2563EB]"
            style={{
              opacity: reducedMotion || autostart ? 1 : 0,
              willChange: 'transform, opacity',
            }}
          >
            T.WebDev
          </p>

          <h1 className="font-heading font-extrabold tracking-tight leading-[1.12] text-[clamp(2.15rem,5.5vw,4.25rem)] text-balance text-[#0F172A]">
            {HEADLINE_WORDS.map((word, index) => (
              <span key={`${word.text}-${index}`}>
                <span
                  ref={(el) => {
                    wordSlotRefs.current[index] = el;
                  }}
                  className="inline-block relative"
                  style={{ willChange: 'transform' }}
                >
                  <span
                    ref={(el) => {
                      finalWordRefs.current[index] = el;
                    }}
                    className={word.gradient ? 'text-gradient-brand' : 'text-[#0F172A]'}
                    style={{
                      opacity: reducedMotion || autostart ? 1 : 0,
                      willChange: 'opacity',
                    }}
                  >
                    {word.text}
                  </span>
                  {!(reducedMotion || autostart) && (
                    <span
                      ref={(el) => {
                        tintWordRefs.current[index] = el;
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 select-none pointer-events-none"
                      style={{
                        color: getHeadlineScatterColor(index),
                        opacity: 1,
                        willChange: 'opacity',
                      }}
                    >
                      {word.text}
                    </span>
                  )}
                </span>
                {index < HEADLINE_WORDS.length - 1 ? ' ' : ''}
              </span>
            ))}
          </h1>

          <div
            ref={endContentRef}
            className="mt-6 flex flex-col items-center"
            style={{
              opacity: reducedMotion || autostart ? 1 : 0,
              pointerEvents: reducedMotion || autostart ? 'auto' : 'none',
              willChange: 'transform, opacity',
            }}
          >
            <p className="text-base sm:text-lg md:text-xl text-[#475569] max-w-xl text-balance leading-relaxed">
              Teboho, web developer in Witbank, South Africa
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#work"
                className="inline-flex items-center justify-center px-6 py-3 text-sm sm:text-base font-semibold text-white rounded-2xl btn-gradient-brand whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                See my work
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 text-sm sm:text-base font-semibold text-[#0F172A] bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-[#2563EB]/40 hover:text-[#2563EB] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Scroll hint & Skip intro */}
        {!(reducedMotion || autostart) && (
          <div
            ref={scrollHintRef}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2.5"
            style={{ willChange: 'opacity' }}
          >
            <div className="flex flex-col items-center gap-1 text-xs font-medium text-[#475569]">
              <span>Scroll</span>
              <ArrowDown className="w-4 h-4 text-[#2563EB] motion-safe:animate-bounce" aria-hidden="true" />
            </div>
            <button
              type="button"
              onClick={handleSkipIntro}
              className="px-3.5 py-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A] bg-white/80 backdrop-blur-sm border border-slate-200/90 rounded-full shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              Skip intro
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
