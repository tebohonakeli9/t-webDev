import { BRAND } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#475569]">
        <p className="font-medium text-[#0F172A]">
          © {new Date().getFullYear()} {BRAND.name}
        </p>
        <p>{BRAND.location}</p>
      </div>
    </footer>
  );
}
