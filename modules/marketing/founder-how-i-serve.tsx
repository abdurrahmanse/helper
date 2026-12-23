"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  FileCheck2,
  Globe2,
  PlaySquare,
  ShieldCheck,
} from "lucide-react";
import { founderProfileData } from "@/data/about-profile";
import { useLocale } from "@/providers/locale-provider";
import { Section, SectionHeader } from "@/components/shared";
import { FadeIn } from "@/components/motion/fade-in";
import { cn } from "@/lib/utils";

const cardVisuals = [
  {
    image: "/images/country-gulf-canada.jpg",
    href: "/videos",
    icon: PlaySquare,
    badgeClass: "bg-[#DC2626] text-white",
    span: "lg:col-span-7",
  },
  {
    image: "/images/cv-documents-desk.jpg",
    href: "/services",
    icon: FileCheck2,
    badgeClass: "bg-brand-teal text-white",
    span: "lg:col-span-5",
  },
  {
    image: "/images/engineering-tech.jpg",
    href: "/destinations",
    icon: Globe2,
    badgeClass: "bg-accent text-white",
    span: "lg:col-span-5",
  },
  {
    image: "/images/visual-direct-apply.svg",
    href: "/contact",
    icon: ShieldCheck,
    badgeClass: "bg-brand-gold text-white",
    span: "lg:col-span-7",
  },
] as const;

export function FounderHowIServe() {
  const { locale } = useLocale();
  const t = founderProfileData[locale].howIServe;

  return (
    <Section tone="default" spacing="lg" containerClassName="space-y-10">
      <SectionHeader
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
        {t.items.map((item, idx) => {
          const visual = cardVisuals[idx % cardVisuals.length];
          const Icon = visual.icon;
          const stepNum = String(idx + 1).padStart(2, "0");

          return (
            <FadeIn
              key={item.title}
              delay={idx * 0.06}
              className={visual.span}
            >
              <Link
                href={visual.href}
                className="group relative flex h-full min-h-72 flex-col justify-end overflow-hidden rounded-3xl border border-border bg-[#0D1117] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-2xl sm:min-h-80"
              >
                <Image
                  src={visual.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#080D16]/95 via-[#080D16]/50 to-[#080D16]/15" />

                {/* Top icon + step pill */}
                <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                  <span
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-2xl shadow-md",
                      visual.badgeClass
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-black/55 px-3 py-1 font-mono text-xs font-bold text-white/90 backdrop-blur-md">
                    {stepNum}
                  </span>
                </div>

                {/* Bottom title + minimal text + arrow */}
                <div className="relative z-10 flex items-end justify-between gap-4">
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-amber-200">
                      {item.title}
                    </h3>
                    <p className="max-w-md text-xs leading-relaxed text-white/80 sm:text-sm">
                      {item.text}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#0D1117] shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
                    <ArrowUpRight className="h-4.5 w-4.5" />
                  </span>
                </div>
              </Link>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
