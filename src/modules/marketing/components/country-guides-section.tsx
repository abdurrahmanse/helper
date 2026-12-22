import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/src/components/shared/container";
import { SectionHeader } from "@/src/components/shared/section-header";
import { VisualFrame } from "@/src/components/shared/visual-frame";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";

const corridors = [
  { code: "UK", name: "United Kingdom", tag: "NHS & Skilled Worker" },
  { code: "DE", name: "Germany", tag: "Chancenkarte & Blue Card" },
  { code: "AE", name: "UAE", tag: "DHA & Employment" },
  { code: "SA", name: "Saudi Arabia", tag: "SCFHS & Engineering" },
  { code: "CA", name: "Canada", tag: "Express Entry & PR" },
  { code: "JP", name: "Japan", tag: "SSW & Tech Visa" },
];

export function CountryGuidesSection() {
  return (
    <section id="country-guides" className="py-16">
      <Container className="space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Destinations"
            title="Key Global Corridors I Guide"
            description="Work visa rules, licensing steps, and PR clarity across major destinations."
          />
          <Button asChild variant="outline" size="sm">
            <Link href="/destinations">
              All Destinations
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <VisualFrame
            src="/images/country-uk-europe.jpg"
            alt="United Kingdom and European career corridor"
            badge="UK & Europe"
            caption="United Kingdom & Germany"
            aspect="video"
          />
          <VisualFrame
            src="/images/country-gulf-canada.jpg"
            alt="Middle East, Canada, and Asia-Pacific career corridor"
            badge="Gulf, Canada & APAC"
            caption="UAE, Saudi Arabia, Canada & Japan"
            aspect="video"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {corridors.map((c) => (
            <div
              key={c.code}
              className="rounded-2xl border border-border bg-card p-3.5 text-center shadow-xs"
            >
              <Badge variant="secondary" className="font-mono text-[11px]">
                {c.code}
              </Badge>
              <p className="mt-2 text-xs font-bold text-foreground">{c.name}</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">{c.tag}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
