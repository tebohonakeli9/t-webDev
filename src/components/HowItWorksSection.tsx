import { PROCESS_STEPS } from '../data/portfolio';
import { RevealOnScroll } from './RevealOnScroll';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <RevealOnScroll>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2563EB]">How it works</p>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
            See your website before you spend a cent.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#475569] leading-relaxed">
            A straightforward four-step process built around trust—no confusing jargon or upfront risk.
          </p>
        </div>
      </RevealOnScroll>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PROCESS_STEPS.map((step, idx) => (
          <RevealOnScroll key={step.number} delayMs={idx * 65}>
            <div className="card-surface h-full p-6 sm:p-7 border border-slate-100 flex flex-col">
              <span className="font-mono text-sm font-semibold text-gradient-brand tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-[#0F172A]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                {step.description}
              </p>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
