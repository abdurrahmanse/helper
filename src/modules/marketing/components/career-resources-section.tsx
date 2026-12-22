import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { careerResources } from "@/src/modules/marketing/data/landing-data";
import { Container } from "@/src/components/shared/container";
import { SectionHeader } from "@/src/components/shared/section-header";
import { VisualFrame } from "@/src/components/shared/visual-frame";

const resourceVisuals = [
  "/images/visual-cv-passport.svg",
  "/images/cv-documents-desk.jpg",
  "/images/visual-healthcare.svg",
  "/images/visual-engineering-tech.svg",
];

export function CareerResourcesSection() {
  return (
    <section
      id="resources"
      className="border-y border-border bg-muted/40 py-16"
    >
      <Container className="space-y-8">
        <SectionHeader
          eyebrow="Career Resources"
          title="Interactive Tools for Every Profession"
          description="Hands-on tools for doctors, nurses, engineers, IT specialists, hospitality staff, and skilled trades."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {careerResources.map((res, idx) => (
            <Link
              key={res.id}
              href={res.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <VisualFrame
                src={resourceVisuals[idx % resourceVisuals.length]}
                alt={res.title}
                badge={res.category}
                aspect="video"
                className="rounded-none border-0 shadow-none"
              />
              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-sm font-bold text-foreground group-hover:text-accent transition-colors">
                  {res.title}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted-foreground">
                  {res.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                  {res.cta}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
