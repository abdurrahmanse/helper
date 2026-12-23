"use client";

import { MessageCircle, Send, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/providers/locale-provider";
import {
  ActionButton,
  BdFlagBackdrop,
  BdFlagIcon,
  Container,
} from "@/components/shared";

export function PageCtaBanner() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const waHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hello HELPER, I would like guidance on legal overseas job applications."
  )}`;

  return (
    <section className="border-t border-border bg-secondary/40 py-12">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-8">
          <BdFlagBackdrop variant="card" />

          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <BdFlagIcon />
                {isBn ? "বাংলাদেশি ম্যানপাওয়ার ডেস্ক" : "Bangladesh Manpower Desk"}
              </span>
              <h2 className="font-display text-2xl font-bold text-foreground">
                {isBn
                  ? "দালাল ছাড়াই লিগ্যালভাবে বিদেশে যেতে চান?"
                  : "Want to Go Abroad Legally & Low-Cost?"}
              </h2>
              <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
                <ShieldCheck className="h-4 w-4 shrink-0 text-brand-teal" />
                {isBn
                  ? "জব খোঁজা, সিভি ও লিগ্যাল ডকুমেন্ট প্রসেসিং-এর সরাসরি গাইড।"
                  : "Direct guidance for overseas job search, CVs & legal documents."}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <ActionButton href="/contact" size="lg" showArrow>
                <Send className="h-4 w-4" />
                {isBn ? "যোগাযোগ করুন" : "Contact"}
              </ActionButton>
              <ActionButton
                href={waHref}
                external
                variant="outline"
                size="lg"
                className="border-primary/40 bg-card/80 text-primary hover:bg-secondary"
              >
                <MessageCircle className="h-4 w-4" />
                {isBn ? "হোয়াটসঅ্যাপ" : "WhatsApp"}
              </ActionButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
