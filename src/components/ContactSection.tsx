import { useState, type FormEvent } from 'react';
import { Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';
import {
  buildContactWhatsAppMessage,
  buildWhatsAppUrl,
  validateContactForm,
} from '../utils/whatsapp';
import { RevealOnScroll } from './RevealOnScroll';

export function ContactSection() {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const directWaUrl = buildWhatsAppUrl(
    CONTACT_INFO.whatsappDigits,
    CONTACT_INFO.defaultWhatsAppMessage
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm({ name, business, message });
    if (!validation.valid) {
      setErrors(validation.errors);
      setPreparedUrl(null);
      return;
    }

    setErrors({});
    const formattedMessage = buildContactWhatsAppMessage({
      name,
      business,
      message,
    });
    const url = buildWhatsAppUrl(CONTACT_INFO.whatsappDigits, formattedMessage);
    setPreparedUrl(url);

    // Open WhatsApp cleanly via anchor element without calling window.open
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      <RevealOnScroll>
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2563EB]">Contact</p>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
            Let&apos;s bring your business online.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#475569] leading-relaxed">
            Send a message on WhatsApp, give me a call, or fill in the quick form below to start your free website preview.
          </p>
        </div>
      </RevealOnScroll>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        {/* Direct Contact Channels */}
        <RevealOnScroll className="lg:col-span-5" delayMs={40}>
          <div className="card-surface h-full p-7 sm:p-8 border border-slate-100 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-heading text-xl font-bold text-[#0F172A]">
                  Direct channels
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">
                  Fastest reply is on WhatsApp.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="flex items-center gap-3.5 text-sm sm:text-base text-[#0F172A] hover:text-[#2563EB] transition-colors"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-[#475569]">Phone &amp; WhatsApp</span>
                    <span className="font-semibold tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
                  </span>
                </a>

                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-3.5 text-sm sm:text-base text-[#0F172A] hover:text-[#2563EB] transition-colors"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-[#475569]">Email</span>
                    <span className="font-semibold break-all">{CONTACT_INFO.email}</span>
                  </span>
                </a>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-2 text-sm text-[#475569]">
                <p>
                  Facebook:{' '}
                  <a
                    href={CONTACT_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0F172A] hover:text-[#2563EB] underline underline-offset-4"
                  >
                    {CONTACT_INFO.facebookLabel}
                  </a>
                </p>
                <p>
                  Instagram:{' '}
                  <a
                    href={CONTACT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0F172A] hover:text-[#2563EB] underline underline-offset-4"
                  >
                    @{CONTACT_INFO.instagramHandle}
                  </a>
                </p>
              </div>
            </div>

            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-white rounded-2xl btn-gradient-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </RevealOnScroll>

        {/* Client-Side WhatsApp Form */}
        <RevealOnScroll className="lg:col-span-7" delayMs={100}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="card-surface h-full p-7 sm:p-8 border border-slate-100 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-heading text-xl font-bold text-[#0F172A]">
                Send a WhatsApp message
              </h3>
              <p className="mt-1.5 text-sm text-[#475569]">
                Fill in your details below and WhatsApp will open with your message ready to send.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#0F172A]"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="e.g. Lerato Mokoena"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-1.5 w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-business"
                    className="block text-sm font-medium text-[#0F172A]"
                  >
                    Business name <span className="text-slate-400 font-normal">(optional)</span>
                  </label>
                  <input
                    id="contact-business"
                    name="business"
                    type="text"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="e.g. Mokoena Salon"
                    className="mt-1.5 w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#0F172A]"
                >
                  What does your business need?
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell me a little about your business and what you'd like on your website..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="mt-1.5 w-full px-4 py-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent resize-y"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-rose-600">
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white rounded-2xl btn-gradient-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Continue to WhatsApp</span>
              </button>

              {preparedUrl && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-[#EFF6FF] border border-[#2563EB]/20 text-sm text-[#0F172A]"
                >
                  <p className="font-medium">
                    Your WhatsApp message is ready.
                  </p>
                  <p className="mt-1 text-xs text-[#475569]">
                    If WhatsApp didn&apos;t open automatically, click below:
                  </p>
                  <a
                    href={preparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                  >
                    Open WhatsApp with your message
                  </a>
                </div>
              )}
            </div>
          </form>
        </RevealOnScroll>
      </div>
    </section>
  );
}
