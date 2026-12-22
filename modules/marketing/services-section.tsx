"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Cpu,
  FileCheck2,
  FileText,
  PlaneTakeoff,
  Stethoscope,
} from "lucide-react";
import { getCopy } from "@/config/translations";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";

const cardMeta = [
  {
    src: "/images/visual-cv-passport.svg",
    href: "/services/passport-police",
    icon: FileCheck2,
  },
  {
    src: "/images/visual-healthcare.svg",
    href: "/services/healthcare-licensing",
    icon: Stethoscope,
  },
  {
    src: "/images/engineering-tech.jpg",
    href: "/services/application-management",
    icon: Cpu,
  },
  {
    src: "/images/visual-direct-apply.svg",
    href: "/services/visa-predeparture",
    icon: PlaneTakeoff,
  },
];

export function ServicesSection() {
  const { locale } = useLocale();
  const t = getCopy(locale).services;

  return (
    <section id="services" className="bg-background py-20 sm:py-24">
      <Container className="space-y-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />
          <Button asChild variant="outline" className="rounded-full px-5">
            <Link href="/services">
              {t.viewAll}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5">
            <Link
              href="/services/international-cv"
              className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-md transition-transform duration-300 hover:-translate-y-1"
            >
              <Image
                src="/images/cv-documents-desk.jpg"
                alt={t.signatureTitle}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07152B] via-[#07152B]/45 to-transparent" />
              <div className="relative space-y-2.5 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-blue-100 backdrop-blur-md">
                  <FileText className="h-3.5 w-3.5" />
                  {t.signatureTag}
                </span>
                <h3 className="font-display text-2xl font-bold leading-snug">
                  {t.signatureTitle}
                </h3>
                <p className="text-sm text-blue-100/85 leading-relaxed">
                  {t.signatureDesc}
                </p>
                <span className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-blue-200">
                  {t.signatureCta} <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </FadeIn>

          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
            {t.cards.map((card, idx) => {
              const meta = cardMeta[idx];
              const Icon = meta.icon;
              return (
                <FadeIn key={card.title} delay={idx * 0.05}>
                  <Link
                    href={meta.href}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary/40">
                      <Image
                        src={meta.src}
                        alt={card.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 30vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary backdrop-blur-sm">
                        <Icon className="h-3 w-3" />
                        {card.tag}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h3 className="flex items-center gap-2 font-display text-base font-bold text-foreground group-hover:text-accent transition-colors">
                          <Icon className="h-4 w-4 shrink-0 text-primary" />
                          {card.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                          {card.subtitle}
                        </p>
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
