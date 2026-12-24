import { siteConfig } from "@/config/site";

const DEFAULT_WHATSAPP_MESSAGE =
  "Hello HELPER, I would like guidance on legal overseas job applications.";

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject?: string): string {
  if (!subject) {
    return `mailto:${siteConfig.email}`;
  }
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}`;
}
