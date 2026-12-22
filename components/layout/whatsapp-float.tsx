"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/providers/locale-provider";

export function WhatsAppFloat() {
  const { locale } = useLocale();
  const text = encodeURIComponent(
    "Hello HELPER, I would like guidance on my international career / CV / documentation."
  );
  const href = `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-xs font-bold text-white shadow-xl transition-transform duration-200 hover:scale-105 hover:bg-[#20bd5a]"
    >
      <MessageCircle className="h-4 w-4 fill-current" />
      <span className="hidden sm:inline">
        {locale === "bn" ? "হোয়াটসঅ্যাপে কথা বলুন" : "WhatsApp Desk"}
      </span>
    </a>
  );
}
