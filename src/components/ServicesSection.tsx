import { SERVICES, type ServiceItem } from '../data/portfolio';
import { RevealOnScroll } from './RevealOnScroll';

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

function ServiceCard({ service }: { service: ServiceItem }) {
  const isAi = service.id === 'ai-agents';

  return (
    <div
      data-testid="service-card"
      className={`card-surface card-surface-hover h-full p-6 sm:p-7 flex flex-col ${
        isAi
          ? 'border border-[#7C3AED]/30 bg-gradient-to-br from-white via-white to-[#7C3AED]/[0.04]'
          : 'border border-slate-100'
      }`}
    >
      <div className="flex items-center gap-3.5">
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
            isAi
              ? 'bg-gradient-to-br from-[#7C3AED] to-[#2563EB] text-white shadow-[0_6px_16px_-4px_rgba(124,58,237,0.45)]'
              : 'bg-gradient-to-br from-[#2563EB]/10 to-[#06B6D4]/15 text-[#2563EB]'
          }`}
        >
          <ServiceIcon id={service.id} />
        </div>
        <h3
          className={`font-heading text-lg font-bold leading-snug ${
            isAi
              ? 'bg-gradient-to-r from-[#7C3AED] to-[#2563EB] bg-clip-text text-transparent'
              : 'text-[#0F172A]'
          }`}
        >
          {service.title}
        </h3>
      </div>

      <p className="mt-4 text-sm sm:text-base text-[#475569] leading-relaxed">
        {service.description}
      </p>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-label="Services"
      className="py-20 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <RevealOnScroll>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2563EB]">Services</p>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
            Everything your business needs to get online cleanly.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#475569] leading-relaxed">
            Clear, practical websites and smart AI tools built to help South African businesses win customers online.
          </p>
        </div>
      </RevealOnScroll>

      <RevealOnScroll delayMs={60}>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
