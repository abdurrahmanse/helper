"use client";

import { Clock, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/lib/links";
import { useI18n } from "@/providers/locale-provider";

export function ContactBannerExtras() {
  const { t } = useI18n();

  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-[#006A4E] px-5 py-2.5 text-xs font-bold text-white transition-transform hover:-translate-y-0.5"
      >
        <MessageCircle className="h-4 w-4" />
        {t("banners.contact.directWhatsApp")}
      </a>
      <a
        href={buildMailtoUrl("HELPER Career Guidance")}
        className="inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-xs font-bold text-foreground transition-colors hover:text-primary"
      >
        <Mail className="h-4 w-4 text-accent" />
        {siteConfig.email}
      </a>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal-soft px-3 py-1.5 text-xs font-semibold text-brand-teal">
        <Clock className="h-3.5 w-3.5" />
        {t("banners.contact.hoursBadge")}
      </span>
    </div>
  );
}
