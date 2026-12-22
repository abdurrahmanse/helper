"use client";

import { MessageCircle, Sparkles } from "lucide-react";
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
    <section className="border-t border-border bg-secondary/40 py-14">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-8 lg:flex-row lg:items-center">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
              <Sparkles className="h-3.5 w-3.5" />
              {isBn ? "ব্যক্তিগত গাইডেন্স" : "Personal Guidance"}
            </span>
            <h2 className="font-display text-2xl font-bold text-foreground">
              {isBn
                ? "আপনার পরবর্তী ধাপ নিয়ে কোনো প্রশ্ন আছে?"
                : "Have Questions About Your Next Step?"}
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              {isBn
                ? "সরাসরি হোয়াটসঅ্যাপে অথবা কন্টাক্ট পেজে বার্তা পাঠান—কোনো দালাল বা কমিশন ছাড়াই।"
                : "Message directly on WhatsApp or via the contact desk—independent guidance with zero brokers."}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <ActionButton href="/contact" size="lg" showArrow>
              {isBn ? "যোগাযোগ করুন" : "Contact Desk"}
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
