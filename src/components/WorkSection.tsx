import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { RevealOnScroll } from './RevealOnScroll';

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);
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
    <RevealOnScroll delayMs={index * 90}>
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group card-surface card-surface-hover block h-full border border-slate-200/70 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
      >
        {/* Browser chrome header */}
        <div className="px-4 py-3 bg-slate-50/90 border-b border-slate-200/70 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          </div>

          <div className="flex-1 min-w-0 px-3 py-1 rounded-lg bg-white border border-slate-200/80 text-xs font-mono text-[#475569] truncate text-center">
            {displayHost}
          </div>

          <span className="shrink-0 text-xs font-semibold text-[#06B6D4] tracking-wide">
            Live
          </span>
        </div>

        {/* Live scaled website preview with clean gradient fallback */}
        <div
          ref={frameRef}
          className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFC] to-[#ECFEFF]"
        >
          {/* Fallback / under-layer always available if iframe fails or while loading */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center select-none">
            <p className="text-xs font-medium text-[#2563EB]">{project.type}</p>
            <p className="mt-1.5 font-heading text-xl font-bold text-[#0F172A]">
              {project.name}
            </p>
            <p className="mt-2 text-xs text-[#475569] max-w-xs">
              Click to open the live website
            </p>
          </div>

          {!iframeError && (
            <iframe
              src={project.url}
              title={`${project.name} live website preview`}
              loading="lazy"
              tabIndex={-1}
              onLoad={() => setIframeLoaded(true)}
              onError={() => setIframeError(true)}
              className={`absolute top-0 left-0 border-0 bg-white transition-opacity duration-500 ${
                iframeLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                width: '1280px',
                height: '800px',
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
                pointerEvents: 'none',
              }}
            />
          )}
        </div>

        {/* Project details */}
        <div className="p-6 sm:p-7">
          <p className="text-xs font-medium text-[#2563EB]">{project.type}</p>
          <h3 className="mt-1.5 font-heading text-xl font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
            {project.name}
          </h3>
          <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
            {project.description}
          </p>

          <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] group-hover:text-[#06B6D4] transition-colors">
            <span>Visit website</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </div>
        </div>
      </a>
    </RevealOnScroll>
  );
}

export function WorkSection() {
  return (
    <section id="work" className="py-20 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <RevealOnScroll>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2563EB]">My work</p>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
            Real websites built for local businesses.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#475569] leading-relaxed">
            Explore live projects currently online. Click any card to open the full website in a new tab.
          </p>
        </div>
      </RevealOnScroll>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.url} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
