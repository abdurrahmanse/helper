import { ShieldCheck, Globe, Users } from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/shared/container";
import { SectionHeader } from "@/src/components/shared/section-header";
import { VisualFrame } from "@/src/components/shared/visual-frame";

const highlights = [
  { icon: ShieldCheck, label: "Independent Guidance — Not a Recruitment Agency" },
  { icon: Users, label: "Doctors, Nurses, Engineers, IT & Skilled Trades" },
  { icon: Globe, label: "Ethical & Transparent — No Guaranteed Job/Visa Claims" },
];

export function AboutUsSection() {
  return (
    <section
      id="about"
      className="border-y border-border bg-muted/40 py-16"
    >
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeader
              eyebrow="About HELPER"
              title="A Transparent Profile Built to Guide, Not Sell"
              description="This platform showcases my work helping Bangladeshi and international professionals prepare clean applications and apply directly abroad."
            />

            <div className="space-y-2.5">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <Icon className="h-4 w-4" />
                    </span>
                    <p className="text-xs font-semibold text-foreground sm:text-sm">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              {siteConfig.disclaimer}
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
            <VisualFrame
              src="/images/engineering-tech.jpg"
              alt="Professional career guidance workspace"
              badge="1-on-1 Guidance"
              aspect="square"
            />
            <VisualFrame
              src="/images/visual-engineering-tech.svg"
              alt="Global portfolio and blueprint visualization"
              badge="All Professions"
              aspect="square"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
