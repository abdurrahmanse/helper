import { Container } from "@/src/components/shared/container";
import { SectionHeader } from "@/src/components/shared/section-header";
import { VisualFrame } from "@/src/components/shared/visual-frame";

const steps = [
  { num: "01", title: "Profile Review", caption: "Map your degree & target country" },
  { num: "02", title: "CV & Profiles", caption: "International ATS & portal setup" },
  { num: "03", title: "Document Pack", caption: "Passport, PCC, MOFA & licenses" },
  { num: "04", title: "Direct Apply", caption: "Submit straight to global employers" },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-y border-border bg-muted/40 py-14"
    >
      <Container className="space-y-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <VisualFrame
              src="/images/visual-direct-apply.svg"
              alt="Direct employer application flow without intermediaries"
              badge="How It Works"
              caption="Simple, transparent guidance — zero middlemen"
              aspect="wide"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <SectionHeader
              eyebrow="Process"
              title="Four Clear Milestones"
              description="Everything organized step by step so you stay in control."
            />

            <div className="grid gap-3 sm:grid-cols-2">
              {steps.map((s) => (
                <div
                  key={s.num}
                  className="rounded-2xl border border-border bg-card p-4 shadow-xs"
                >
                  <span className="font-mono text-xs font-bold text-accent">
                    {s.num}
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold text-foreground">
                    {s.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {s.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
