import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/src/components/shared/container";
import { SectionHeader } from "@/src/components/shared/section-header";
import { VisualFrame } from "@/src/components/shared/visual-frame";
import { Button } from "@/src/components/ui/button";

const visualBento = [
  {
    src: "/images/cv-documents-desk.jpg",
    alt: "International ATS CV and profile preparation",
    badge: "CV & Profile",
    title: "International CV & LinkedIn",
    subtitle: "NHS, Europass, Canadian & Gulf formats",
    span: "md:col-span-6",
  },
  {
    src: "/images/visual-cv-passport.svg",
    alt: "Passport, Police Clearance, and document attestation",
    badge: "Documentation",
    title: "Passports, PCC & Attestation",
    subtitle: "e-Passport, NID alignment, MOFA & transcripts",
    span: "md:col-span-6",
  },
  {
    src: "/images/visual-healthcare.svg",
    alt: "Doctors and nurses overseas licensing guidance",
    badge: "Healthcare",
    title: "Doctors & Nurses",
    subtitle: "BMDC/BNMC, OET, DataFlow & hospital portals",
    span: "md:col-span-4",
  },
  {
    src: "/images/engineering-tech.jpg",
    alt: "Engineering and IT global opportunities",
    badge: "Tech & Engineering",
    title: "Engineers, IT & Trades",
    subtitle: "ZAB, WES, EU Blue Card & skilled routes",
    span: "md:col-span-4",
  },
  {
    src: "/images/visual-direct-apply.svg",
    alt: "Direct applications and work visa guidance",
    badge: "Direct Apply",
    title: "Work Visas & PR Clarity",
    subtitle: "Apply directly to employers — zero middlemen",
    span: "md:col-span-4",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-16">
      <Container className="space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="What I Do"
            title="Visual Overview of My Services"
            description="End-to-end career preparation and documentation guidance—shown simply."
          />
          <Button asChild variant="outline" size="sm">
            <Link href="/services">
              All Services
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-5 md:grid-cols-12">
          {visualBento.map((item) => (
            <div
              key={item.title}
              className={`${item.span} group overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md`}
            >
              <VisualFrame
                src={item.src}
                alt={item.alt}
                badge={item.badge}
                aspect="video"
                className="rounded-none border-0 shadow-none"
              />
              <div className="p-4">
                <h3 className="text-sm font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
