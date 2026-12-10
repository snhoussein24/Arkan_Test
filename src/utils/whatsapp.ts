import type { Language } from '../i18n';

const DEFAULT_PHONE = '966500000000';

/**
 * Strips spaces, symbols, plus signs, and leading `00` international prefix
 * so wa.me receives a clean international numeric string.
 */
export function cleanPhoneNumber(phone: string): string {
  const digitsOnly = phone.replace(/[^\d]/g, '').replace(/^00+/, '');
  return digitsOnly || DEFAULT_PHONE;
}

/**
 * Builds a properly encoded WhatsApp click-to-chat URL (`https://wa.me/{number}?text=...`).
 */
export function buildWhatsAppUrl(phone: string, message?: string): string {
  const cleaned = cleanPhoneNumber(phone);
  const trimmedMessage = message?.trim();
  if (!trimmedMessage) {
    return `https://wa.me/${cleaned}`;
  }
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(trimmedMessage)}`;
}

/**
 * Generates a localized inquiry message that includes the project title automatically.
 */
export function buildProjectInquiryMessage(
  projectTitle: string,
  lang: Language,
  location?: string
): string {
  if (lang === 'en') {
    const loc = location ? ` (${location})` : '';
    return `Hello Arkan Studio, I would like to inquire about a project similar to "${projectTitle}"${loc}.`;
  }
  const loc = location ? ` (${location})` : '';
  return `السلام عليكم، أود الاستفسار عن مشروع مشابه لـ «${projectTitle}»${loc}.`;
}
