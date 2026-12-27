"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/links";
import { useLocale } from "@/providers/locale-provider";

export function WhatsAppFloat() {
  const { locale } = useLocale();
  const href = buildWhatsAppUrl();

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
