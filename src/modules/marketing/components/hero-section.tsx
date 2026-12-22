import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/shared/container";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { FadeIn } from "@/src/components/motion/fade-in";

const heroTags = [
  "Doctors & Nurses",
  "Engineers & IT",
  "CV & Passports",
  "Direct Applications",
  "Work Visas & PR",
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-radial-glow">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-35" />

      <Container className="relative py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5 space-y-5">
            <Badge variant="secondary" className="gap-1.5 px-3 py-1 text-xs">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Independent Career Guidance • Bangladesh → Global
            </Badge>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
                {siteConfig.name} — {siteConfig.tagline}
              </p>
              <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl leading-[1.06]">
                Global Careers,{" "}
                <span className="text-accent">Guided Clearly</span>.
              </h1>
            </div>

            <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
              Helping doctors, nurses, engineers, and skilled professionals
              prepare CVs, passports, and direct overseas applications—without
              middlemen.
            </p>

            <div className="flex flex-wrap gap-1.5">
              {heroTags.map((tag) => (
                <Badge key={tag} variant="outline" className="font-normal">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="lg">
                <Link href="/services">
                  Explore Services
                  <ArrowDownRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Contact Desk</Link>
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-7">
            <div className="grid grid-cols-12 gap-3.5">
              <div className="col-span-12 relative aspect-[16/9] overflow-hidden rounded-3xl border border-border bg-primary shadow-xl">
                <Image
                  src="/images/hero-global-routes.svg"
                  alt="Global career pathways connecting Bangladesh to international destinations"
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              <div className="col-span-6 relative aspect-[16/10] overflow-hidden rounded-2xl border border-border shadow-md">
                <Image
                  src="/images/cv-documents-desk.jpg"
                  alt="International CV and passport preparation"
                  fill
                  sizes="(max-width: 768px) 50vw, 30vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06101f]/80 to-transparent p-3">
                  <p className="text-xs font-semibold text-white">
                    CV &amp; Passport Prep
                  </p>
                </div>
              </div>

              <div className="col-span-6 relative aspect-[16/10] overflow-hidden rounded-2xl border border-border shadow-md">
                <Image
                  src="/images/country-uk-europe.jpg"
                  alt="Global work visa destinations"
                  fill
                  sizes="(max-width: 768px) 50vw, 30vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06101f]/80 to-transparent p-3">
                  <p className="text-xs font-semibold text-white">
                    14 Global Corridors
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
