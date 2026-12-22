"use client";

import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { ContactInfoPanel } from "@/modules/marketing/contact-info-panel";
import { ContactFormPanel } from "@/modules/marketing/contact-form-panel";

export function ContactSection() {
  const { locale } = useLocale();

  return (
    <section id="contact" className="bg-background py-20 sm:py-24">
      <Container>
        <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-lg">
          <div className="grid lg:grid-cols-12">
            <ContactInfoPanel locale={locale} />
            <ContactFormPanel locale={locale} />
          </div>
        </div>
      </Container>
    </section>
  );
}
