"use client";

import { HelpCircle } from "lucide-react";
import { getCopy } from "@/config/translations";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqSection() {
  const { locale } = useLocale();
  const t = getCopy(locale).faq;

  return (
    <section
      id="faq"
      className="border-t border-border bg-muted/35 py-20 sm:py-24"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <SectionHeader
                eyebrow={t.eyebrow}
                title={t.title}
                description={t.description}
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-border bg-card px-6 py-2 shadow-xs">
              <Accordion type="single" collapsible className="w-full">
                {t.items.map((item, idx) => (
                  <AccordionItem key={item.q} value={`faq-${idx}`}>
                    <AccordionTrigger className="py-5 text-base font-semibold">
                      <span className="inline-flex items-center gap-2.5 text-left">
                        <HelpCircle className="h-4 w-4 shrink-0 text-primary" />
                        {item.q}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="text-sm">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
