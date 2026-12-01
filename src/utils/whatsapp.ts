export interface ContactFormValues {
  name: string;
  business?: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: {
    name?: string;
    message?: string;
  };
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  const trimmedMessage = message.trim();
  if (!trimmedMessage) {
    return `https://wa.me/${cleanDigits}`;
  }
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(trimmedMessage)}`;
}

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: { name?: string; message?: string } = {};

  if (!values.name || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!values.message || values.message.trim().length < 5) {
    errors.message = 'Please tell me briefly about your website or business.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildContactWhatsAppMessage(values: ContactFormValues): string {
  const cleanName = values.name.trim();
  const cleanBusiness = values.business?.trim();
  const cleanMessage = values.message.trim();

  if (cleanBusiness) {
    return `Hi Teboho, my name is ${cleanName} (${cleanBusiness}). ${cleanMessage}`;
  }
  return `Hi Teboho, my name is ${cleanName}. ${cleanMessage}`;
}
