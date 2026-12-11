import { CONTACT_INFO } from '../data/portfolio';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function HeroIntro() {
  const waHref = buildWhatsAppUrl(
    CONTACT_INFO.whatsappDigits,
    CONTACT_INFO.defaultWhatsAppMessage
  );

  return (
    <section
      id="top"
      aria-label="Introduction"
      data-testid="hero-section"
      className="relative min-h-[78vh] sm:min-h-[82vh] pt-24 pb-16 sm:pt-28 sm:pb-20 bg-gradient-to-b from-white via-[#F8FAFC] to-[#EFF6FF] flex items-center justify-center overflow-hidden"
    >
      {/* Subtle atmospheric radial accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-[#2563EB]/[0.06] blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[480px] h-[320px] rounded-full bg-[#06B6D4]/[0.06] blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center">
        <p className="mb-4 text-sm sm:text-base font-bold tracking-wide text-[#2563EB]">
          T.WebDev
        </p>

        <h1 className="font-heading font-extrabold tracking-tight leading-[1.12] text-[clamp(2.15rem,5.5vw,4.25rem)] text-balance text-[#0F172A]">
          I build <span className="text-gradient-brand">websites</span> that bring your business{' '}
          <span className="text-gradient-brand">online.</span>
        </h1>

        <p className="mt-6 text-base sm:text-lg md:text-xl text-[#475569] max-w-xl text-balance leading-relaxed">
          Teboho, web developer in Witbank, Mpumalanga and Qwa-Qwa, Free State, South Africa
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
    </section>
  );
}
