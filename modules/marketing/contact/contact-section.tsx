"use client";

import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { ContactInfoPanel } from "@/modules/marketing/contact/contact-info-panel";
import { ContactFormPanel } from "@/modules/marketing/contact/contact-form-panel";

export function ContactSection() {
  const { locale } = useLocale();

  return (
    <section id="contact" className="py-10 sm:py-16 lg:py-20">
      <Container>
        <div className="overflow-hidden rounded-3xl bg-card">
          <div className="grid lg:grid-cols-12">
            <ContactInfoPanel locale={locale} />
            <ContactFormPanel locale={locale} />
          </div>
        </div>
      </Container>
    </section>
  );
}
