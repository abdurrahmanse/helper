"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Globe2, MapPin } from "lucide-react";
import { getCopy } from "@/config/translations";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";

const regionMeta = [
  {
    src: "/images/country-uk-europe.jpg",
    countries: ["UK", "Germany", "Netherlands", "Ireland"],
  },
  {
    src: "/images/country-gulf-canada.jpg",
    countries: ["UAE", "Canada", "Saudi Arabia", "Japan"],
  },
];

export function CountryGuidesSection() {
  const { locale } = useLocale();
  const t = getCopy(locale).destinations;

  return (
    <section id="country-guides" className="bg-background py-20 sm:py-24">
      <Container className="space-y-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />
          <Button asChild variant="outline" className="rounded-full px-5">
            <Link href="/destinations">
              {t.viewAll}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {t.regions.map((card, idx) => {
            const meta = regionMeta[idx];
            return (
              <FadeIn key={card.title} delay={idx * 0.08}>
                <Link
                  href="/destinations"
                  className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-md transition-transform duration-300 hover:-translate-y-1 sm:p-8"
                >
                  <Image
                    src={meta.src}
                    alt={card.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07152B]/95 via-[#07152B]/40 to-transparent" />

                  <div className="relative space-y-3 text-white">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-blue-100 backdrop-blur-md">
                      <Globe2 className="h-3.5 w-3.5" />
                      {card.region}
                    </span>
                    <h3 className="font-display text-2xl font-bold sm:text-3xl">
                      {card.title}
                    </h3>
                    <p className="max-w-md text-sm text-blue-100/85">
                      {card.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {meta.countries.map((c) => (
                        <span
                          key={c}
                          className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs font-medium text-white backdrop-blur-sm"
                        >
                          <MapPin className="h-3 w-3 text-blue-200" />
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
