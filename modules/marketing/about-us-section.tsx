"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe, Scale, ShieldCheck } from "lucide-react";
import { getCopy } from "@/config/translations";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";

const pillarIcons = [ShieldCheck, Scale, Globe];

export function AboutUsSection() {
  const { locale } = useLocale();
  const t = getCopy(locale).about;

  return (
    <section
      id="about"
      className="border-y border-border bg-muted/40 py-20 sm:py-24"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-card shadow-lg">
                <Image
                  src="/images/abdurrahman.jpg"
                  alt="Abdur Rahman — Founder & Global Career Mentor at HELPER"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="mt-4 rounded-2xl border border-border bg-card p-5 shadow-md sm:ml-8 sm:-mt-12 sm:relative sm:z-10">
                <p className="font-display text-sm font-bold text-primary">
                  {t.quote}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {t.disclaimer}
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-6 space-y-6">
            <SectionHeader
              eyebrow={t.eyebrow}
              title={t.title}
              description={t.description}
            />

            <div className="space-y-3">
              {t.pillars.map((item, idx) => {
                const Icon = pillarIcons[idx % pillarIcons.length];
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-border bg-card p-4 shadow-xs"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Button asChild variant="outline" className="rounded-full px-5">
              <Link href="/about">
                {t.readMore}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
