import { BRAND, WHY_CHOOSE_ME } from '../data/portfolio';
import { RevealOnScroll } from './RevealOnScroll';

export function WhyChooseMeSection() {
  return (
    <section
      id="why-choose-me"
      className="py-20 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <RevealOnScroll className="lg:col-span-5">
          <div>
            <p className="text-sm font-semibold text-[#2563EB]">Why choose me</p>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
              Built with care in Witbank, Mpumalanga and Qwa-Qwa, Free State, for businesses across South Africa.
            </h2>

            <div className="mt-6 card-surface p-6 sm:p-7 border border-slate-100">
              <p className="text-base font-semibold text-[#0F172A]">
                Meet {BRAND.owner}
              </p>
              <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                {BRAND.about}
              </p>
              <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                As a {BRAND.role.toLowerCase()} based in {BRAND.location}, I work with{' '}
                <span className="font-medium text-[#0F172A]">
                  {BRAND.skills.join(', ')}
                </span>{' '}
                — serving businesses across South Africa.
              </p>
            </div>
          </div>
        </RevealOnScroll>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {WHY_CHOOSE_ME.map((item, idx) => (
            <RevealOnScroll
              key={item.title}
              delayMs={idx * 55}
              className={idx === WHY_CHOOSE_ME.length - 1 ? 'sm:col-span-2' : ''}
            >
              <div className="card-surface h-full p-6 border border-slate-100">
                <h3 className="font-heading text-lg font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
