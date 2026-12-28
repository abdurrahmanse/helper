import { siteConfig } from "../config/site.ts";

const DEFAULT_WHATSAPP_MESSAGE =
  "Hello HELPER, I would like guidance on legal overseas job applications.";

/**
 * Normalizes Bangladeshi or international phone strings into pure digits
 * required by WhatsApp's official `wa.me` universal deep link.
 */
export function normalizeWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("01") && digits.length === 11) {
    return `88${digits}`;
  }
  return digits || "8801705952160";
}

export function buildWhatsAppUrl(
  message: string = DEFAULT_WHATSAPP_MESSAGE
): string {
  const phone = normalizeWhatsAppNumber(siteConfig.whatsappNumber);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject?: string): string {
  if (!subject) {
    return `mailto:${siteConfig.email}`;
  }
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}`;
}
