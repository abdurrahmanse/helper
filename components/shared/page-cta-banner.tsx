"use client";

import { MessageCircle, Send, ShieldCheck, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/providers/locale-provider";
import { ActionButton, Container } from "@/components/shared";

export function PageCtaBanner() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const waHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hello HELPER, I would like guidance on my international career."
  )}`;

  return (
    <section className="border-t border-border bg-secondary/40 py-12">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-8 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
              <Sparkles className="h-3.5 w-3.5" />
              {isBn ? "সরাসরি গাইডেন্স" : "Direct Guidance"}
            </span>
            <h2 className="text-gradient-royal font-display text-2xl font-bold">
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
              className="border-[#25D366]/50 text-[#15803d] hover:bg-[#25D366]/10 dark:text-[#4ade80]"
            >
              <MessageCircle className="h-4 w-4" />
              {isBn ? "হোয়াটসঅ্যাপ" : "WhatsApp"}
            </ActionButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
