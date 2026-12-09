import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { computeScrollProgress } from '../utils/heroMath';
import {
  computeActiveProjectIndex,
  computeCarouselCardPose,
  computeDeltaToProject,
  computeWorkCarouselAngle,
} from '../utils/workCarouselMath';

function ProjectCardContent({
  project,
  isFront,
}: {
  project: ProjectItem;
  isFront: boolean;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.35);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeError, setIframeError] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / 1280);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const displayHost = project.url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <>
      {/* Browser chrome header */}
      <div className="px-3.5 sm:px-4 py-2.5 sm:py-3 bg-slate-50/95 border-b border-slate-200/70 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        </div>

        <div className="flex-1 min-w-0 px-2.5 py-1 rounded-lg bg-white border border-slate-200/80 text-[11px] sm:text-xs font-mono text-[#475569] truncate text-center">
          {displayHost}
        </div>

        <span className="shrink-0 text-[11px] sm:text-xs font-semibold text-[#06B6D4] tracking-wide">
          Live
        </span>
      </div>

      {/* Live scaled website preview with clean gradient fallback */}
      <div
        ref={frameRef}
        className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFC] to-[#ECFEFF]"
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center select-none">
          <p className="text-xs font-medium text-[#2563EB]">{project.type}</p>
          <p className="mt-1 font-heading text-lg font-bold text-[#0F172A]">
            {project.name}
          </p>
          <p className="mt-1.5 text-xs text-[#475569] max-w-xs">
            Click to open the live website
          </p>
        </div>

        {!iframeError && (
          <iframe
            src={project.url}
            title={`${project.name} live website preview`}
            loading="eager"
            tabIndex={-1}
            onLoad={() => setIframeLoaded(true)}
            onError={() => setIframeError(true)}
            className={`absolute top-0 left-0 border-0 bg-white transition-opacity duration-500 ${
              iframeLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              width: '1280px',
              height: '720px',
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              pointerEvents: 'none',
            }}
          />
        )}
      </div>

      {/* Project details */}
      <div className="p-4 sm:p-6">
        <p className="text-xs font-medium text-[#2563EB]">{project.type}</p>
        <h3
          className={`mt-1 font-heading text-lg sm:text-xl font-bold transition-colors ${
            isFront ? 'text-[#0F172A] group-hover:text-[#2563EB]' : 'text-[#0F172A]'
          }`}
        >
          {project.name}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-3">
          {project.description}
        </p>

        <div className="mt-3.5 sm:mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2563EB] group-hover:text-[#06B6D4] transition-colors">
          <span>{isFront ? 'Visit website' : 'View upfront'}</span>
          <ArrowUpRight
            className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </>
  );
}

export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const scrollProgressRef = useRef(0);
  const currentOffsetRef = useRef(0);
  const targetOffsetRef = useRef(0);
  const stageWidthRef = useRef(1024);
  const activeIndexRef = useRef(0);

  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startOffset: number;
    moved: boolean;
  }>({ active: false, startX: 0, startOffset: 0, moved: false });

  const [activeIndex, setActiveIndex] = useState(0);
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

  const rotateToProject = useCallback((targetIdx: number) => {
    const currentAngle = computeWorkCarouselAngle(
      scrollProgressRef.current,
      targetOffsetRef.current
    );
    const delta = computeDeltaToProject(currentAngle, targetIdx, PROJECTS.length);
    targetOffsetRef.current += delta;
  }, []);

  const stepProject = useCallback((direction: 1 | -1) => {
    const stepDeg = 360 / PROJECTS.length;
    targetOffsetRef.current += direction * stepDeg;
  }, []);

  const applyFrame = useCallback(() => {
    if (reducedMotion) return;
    const totalAngle = computeWorkCarouselAngle(
      scrollProgressRef.current,
      currentOffsetRef.current
    );
    const stageWidth = stageWidthRef.current;

    for (let i = 0; i < PROJECTS.length; i++) {
      const cardEl = cardRefs.current[i];
      if (!cardEl) continue;

      const pose = computeCarouselCardPose(i, PROJECTS.length, totalAngle, stageWidth);
      cardEl.style.opacity = pose.opacity.toFixed(3);
      cardEl.style.zIndex = String(pose.zIndex);
      cardEl.style.transform = `translate3d(calc(-50% + ${pose.x.toFixed(
        2
      )}px), calc(-50% + ${pose.y.toFixed(2)}px), 0px) scale(${pose.scale.toFixed(4)})`;
    }

    const nextActive = computeActiveProjectIndex(totalAngle, PROJECTS.length);
    if (nextActive !== activeIndexRef.current) {
      activeIndexRef.current = nextActive;
      setActiveIndex(nextActive);
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    const measureStage = () => {
      if (stageRef.current) {
        stageWidthRef.current = stageRef.current.clientWidth || window.innerWidth;
      }
    };

    const updateScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      scrollProgressRef.current = computeScrollProgress(
        window.scrollY,
        sectionTop,
        section.offsetHeight,
        window.innerHeight
      );
    };

    measureStage();
    updateScroll();
    applyFrame();

    let rafId = 0;
    const tick = () => {
      if (!dragStateRef.current.active) {
        const diff = targetOffsetRef.current - currentOffsetRef.current;
        if (Math.abs(diff) > 0.05) {
          currentOffsetRef.current += diff * 0.14;
        } else {
          currentOffsetRef.current = targetOffsetRef.current;
        }
      }
      applyFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', measureStage);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', measureStage);
    };
  }, [applyFrame, reducedMotion]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startOffset: targetOffsetRef.current,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 8) {
      drag.moved = true;
    }
    if (drag.moved) {
      const nextOffset = drag.startOffset - dx * 0.32;
      currentOffsetRef.current = nextOffset;
      targetOffsetRef.current = nextOffset;
    }
  };

  const handlePointerUp = () => {
    const drag = dragStateRef.current;
    if (!drag.active) return;
    drag.active = false;
    if (drag.moved) {
      const stepDeg = 360 / PROJECTS.length;
      const currentTotal = computeWorkCarouselAngle(
        scrollProgressRef.current,
        currentOffsetRef.current
      );
      const nearestIndex = computeActiveProjectIndex(currentTotal, PROJECTS.length);
      const delta = computeDeltaToProject(currentTotal, nearestIndex, PROJECTS.length);
      targetOffsetRef.current = currentOffsetRef.current + delta;
      // Suppress the synthetic click right after a drag
      window.setTimeout(() => {
        dragStateRef.current.moved = false;
      }, 60);
      void stepDeg;
    }
  };

  if (reducedMotion) {
    return (
      <section id="work" className="py-20 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2563EB]">My work</p>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
            Real websites built for local businesses.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#475569] leading-relaxed">
            Explore live projects currently online. Click any card to open the full website in a new tab.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-7">
          {PROJECTS.map((project) => (
            <a
              key={project.url}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group card-surface card-surface-hover block h-full border border-slate-200/70 overflow-hidden"
            >
              <ProjectCardContent project={project} isFront />
            </a>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-label="My work"
      className="relative"
      style={{ height: `${PROJECTS.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-5 sm:pb-7">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 shrink-0">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#2563EB]">My work</p>
            <h2 className="mt-1 font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
              Real websites built for local businesses.
            </h2>
          </div>

          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#475569]">
            <RotateCw className="w-3.5 h-3.5 text-[#2563EB]" aria-hidden="true" />
            <span>Scroll or drag to spin 360°</span>
            <span
              data-testid="work-progress-label"
              className="ml-1 font-mono font-semibold text-[#0F172A] tabular-nums"
            >
              {activeIndex + 1} / {PROJECTS.length}
            </span>
          </div>
        </div>

        {/* 360° Carousel Stage (cards stay flat) */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative flex-1 min-h-0 w-full select-none touch-pan-y"
        >
          {PROJECTS.map((project, index) => {
            const isFront = index === activeIndex;
            return (
              <div
                key={project.url}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                data-testid="work-carousel-card"
                data-active={isFront ? 'true' : 'false'}
                className="absolute left-1/2 top-1/2 w-[296px] sm:w-[400px] md:w-[440px]"
                style={{
                  willChange: 'transform, opacity',
                }}
              >
                <div
                  className={`relative rounded-[20px] bg-white overflow-hidden transition-shadow duration-300 ${
                    isFront
                      ? 'border border-slate-200/80 shadow-[0_24px_55px_-15px_rgba(15,23,42,0.18)]'
                      : 'border border-slate-200/70 shadow-[0_14px_30px_-14px_rgba(15,23,42,0.12)]'
                  }`}
                >
                  {isFront ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        if (dragStateRef.current.moved) {
                          e.preventDefault();
                        }
                      }}
                      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-inset"
                    >
                      <ProjectCardContent project={project} isFront />
                    </a>
                  ) : (
                    <div className="relative">
                      <ProjectCardContent project={project} isFront={false} />
                      <button
                        type="button"
                        onClick={() => rotateToProject(index)}
                        aria-label={`Bring ${project.name} to the front`}
                        className="absolute inset-0 w-full h-full bg-slate-900/[0.04] hover:bg-transparent transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-inset"
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* 360° Carousel Controls */}
        <div className="shrink-0 flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
          <button
            type="button"
            onClick={() => stepProject(-1)}
            aria-label="Previous project"
            className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 text-[#0F172A] hover:border-[#2563EB]/40 hover:text-[#2563EB] shadow-sm inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Choose a website">
            {PROJECTS.map((project, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={project.url}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Show ${project.name}`}
                  onClick={() => rotateToProject(index)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    selected
                      ? 'w-8 btn-gradient-brand'
                      : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => stepProject(1)}
            aria-label="Next project"
            className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 text-[#0F172A] hover:border-[#2563EB]/40 hover:text-[#2563EB] shadow-sm inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
