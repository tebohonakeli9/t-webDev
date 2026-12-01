import { MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function FloatingWhatsApp() {
  const waHref = buildWhatsAppUrl(
    CONTACT_INFO.whatsappDigits,
    CONTACT_INFO.defaultWhatsAppMessage
  );

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Teboho on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center gap-2 h-12 w-12 sm:w-auto sm:px-4 rounded-full text-white bg-[#2563EB] hover:bg-[#1D4ED8] shadow-[0_8px_24px_rgba(37,99,235,0.32)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
