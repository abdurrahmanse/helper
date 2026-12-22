import { faqItems } from "@/src/modules/marketing/data/landing-data";
import { Container } from "@/src/components/shared/container";
import { SectionHeader } from "@/src/components/shared/section-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/src/components/ui/accordion";

export function FaqSection() {
  return (
    <section id="faq" className="py-20">
      <Container className="max-w-4xl space-y-10">
        <SectionHeader
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Clear answers on how HELPER works, how we support direct applications, and our ethical non-agency policy."
          align="center"
        />

        <div className="rounded-2xl border border-border bg-card px-6 py-2 shadow-xs">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, idx) => (
              <AccordionItem key={item.q} value={`faq-${idx}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  );
}
