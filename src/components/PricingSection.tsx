import { Check } from 'lucide-react';
import { CONTACT_INFO, PRICING_PLANS, type PricingPlanItem } from '../data/portfolio';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { RevealOnScroll } from './RevealOnScroll';

function PricingCard({ plan, index }: { plan: PricingPlanItem; index: number }) {
  const waHref = buildWhatsAppUrl(
    CONTACT_INFO.whatsappDigits,
    plan.whatsappMessage
  );
  const isFeatured = Boolean(plan.featured);

  return (
    <RevealOnScroll delayMs={index * 70}>
      <div
        data-testid={`pricing-card-${plan.id}`}
        className={`card-surface card-surface-hover h-full p-7 sm:p-9 flex flex-col justify-between ${
          isFeatured
            ? 'border border-[#7C3AED]/30 bg-gradient-to-br from-white via-white to-[#7C3AED]/[0.03]'
            : 'border border-slate-100'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-4">
            <h4 className="font-heading text-2xl font-bold text-[#0F172A]">
              {plan.name}
            </h4>

            {plan.badge && (
              <span className="shrink-0 whitespace-nowrap px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#2563EB]">
                {plan.badge}
              </span>
            )}
          </div>

          <div className="mt-5 flex items-baseline gap-2">
            <span
              className={`font-heading text-4xl sm:text-5xl font-extrabold tabular-nums ${
                isFeatured
                  ? 'bg-gradient-to-r from-[#7C3AED] to-[#2563EB] bg-clip-text text-transparent'
                  : 'text-gradient-brand'
              }`}
            >
              {plan.price}
            </span>
            <span className="text-sm font-medium text-[#475569]">
              {plan.period}
            </span>
          </div>

          <p className="mt-2 text-sm font-medium text-[#475569]">
            {plan.terms}
          </p>

          <ul className="mt-7 space-y-3">
            {plan.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 text-sm sm:text-base text-[#0F172A]"
              >
                <span
                  className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    isFeatured
                      ? 'bg-[#7C3AED]/10 text-[#7C3AED]'
                      : 'bg-[#2563EB]/10 text-[#2563EB]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white rounded-2xl whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
              isFeatured
                ? 'bg-gradient-to-r from-[#7C3AED] to-[#2563EB] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-8px_rgba(124,58,237,0.4)] focus-visible:ring-[#7C3AED]'
                : 'btn-gradient-brand focus-visible:ring-[#2563EB]'
            }`}
          >
            {plan.buttonLabel}
          </a>
        </div>
      </div>
    </RevealOnScroll>
  );
}

export function PricingSection() {
  const onceOffPackages = PRICING_PLANS.filter((plan) => plan.group === 'once-off');
  const monthlyPlans = PRICING_PLANS.filter((plan) => plan.group === 'monthly');

  return (
    <section id="pricing" className="py-20 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <RevealOnScroll>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2563EB]">Pricing</p>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
            Simple pricing
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#475569] leading-relaxed">
            See a free preview of your website first. You only pay if you love it.
          </p>
        </div>
      </RevealOnScroll>

      {/* Group 1: Once-off website build */}
      <div className="mt-12">
        <RevealOnScroll>
          <h3 className="font-heading text-lg font-bold text-[#0F172A]">
            Once-off website build
          </h3>
        </RevealOnScroll>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
          {onceOffPackages.map((plan, index) => (
            <PricingCard key={plan.id} plan={plan} index={index} />
          ))}
        </div>
      </div>

      {/* Group 2: Optional monthly care plans */}
      <div className="mt-14 pt-10 border-t border-slate-200/70">
        <RevealOnScroll>
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0F172A] text-balance">
            Want me to keep it running? Optional monthly plans
          </h3>
        </RevealOnScroll>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
          {monthlyPlans.map((plan, index) => (
            <PricingCard key={plan.id} plan={plan} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
