import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface NavbarProps {
  visible: boolean;
}

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'My work' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ visible }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const waHref = buildWhatsAppUrl(
    CONTACT_INFO.whatsappDigits,
    CONTACT_INFO.defaultWhatsAppMessage
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 -translate-y-3 pointer-events-none'
      }`}
      aria-hidden={!visible}
    >
      <div className="bg-white/85 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_12px_rgba(15,23,42,0.04)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            tabIndex={visible ? 0 : -1}
            className="font-heading text-lg font-extrabold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-md"
          >
            T.<span className="text-gradient-brand">WebDev</span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                tabIndex={visible ? 0 : -1}
                className="whitespace-nowrap shrink-0 hover:text-[#0F172A] transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={visible ? 0 : -1}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs md:text-sm font-semibold text-white rounded-xl btn-gradient-brand whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              Chat on WhatsApp
            </a>

            <button
              type="button"
              tabIndex={visible ? 0 : -1}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#0F172A] hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile"
            className="md:hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-md px-4 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-[#0F172A] hover:bg-slate-50 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white rounded-xl btn-gradient-brand"
            >
              Chat on WhatsApp
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
