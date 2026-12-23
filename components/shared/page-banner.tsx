"use client";

import { Globe2, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { VisualFrame } from "@/components/shared/visual-frame";
import { useLocale } from "@/providers/locale-provider";

interface PageBannerProps {
  eyebrow: string;
  eyebrowBn?: string;
  title: string;
  titleBn?: string;
  description: string;
  descriptionBn?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageBadge?: string;
  imageBadgeBn?: string;
  children?: React.ReactNode;
}

export function PageBanner({
  eyebrow,
  eyebrowBn,
  title,
  titleBn,
  description,
  descriptionBn,
  imageSrc,
  imageAlt,
  imageBadge,
  imageBadgeBn,
  children,
}: PageBannerProps) {
  const { locale } = useLocale();
  const isBn = locale === "bn";

  return (
    <section className="relative overflow-hidden border-b border-border bg-radial-glow py-10 sm:py-14">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-3.5 xs:px-4 sm:px-6 lg:px-8 xl:px-10 2xl:max-w-[1400px]">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className={imageSrc ? "lg:col-span-7 space-y-3.5" : "max-w-3xl space-y-3.5"}>
            <Badge
              variant="accent"
              className="inline-flex items-center gap-1.5 uppercase tracking-wider text-[11px]"
            >
              <Sparkles className="h-3 w-3" />
              {isBn && eyebrowBn ? eyebrowBn : eyebrow}
            </Badge>
            <h1 className="text-gradient-royal text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {isBn && titleBn ? titleBn : title}
            </h1>
            <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
              {isBn && descriptionBn ? descriptionBn : description}
            </p>

            {/* Minimal visual icon strip */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/85 px-3 py-1 text-xs font-medium text-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-teal" />
                {isBn ? "১০০% লিগ্যাল ও কম খরচ" : "Legal & Low-Cost"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/85 px-3 py-1 text-xs font-medium text-foreground">
                <Globe2 className="h-3.5 w-3.5 text-accent" />
                {isBn ? "দালাল ছাড়াই আবেদন" : "Broker-Free Apply"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/85 px-3 py-1 text-xs font-medium text-foreground">
                <TrendingUp className="h-3.5 w-3.5 text-brand-gold" />
                {isBn ? "বাংলাদেশি ম্যানপাওয়ার" : "BD Manpower"}
              </span>
            </div>

            {children && <div className="pt-2">{children}</div>}
          </div>

          {imageSrc && (
            <div className="lg:col-span-5">
              <VisualFrame
                src={imageSrc}
                alt={imageAlt ?? title}
                badge={isBn && imageBadgeBn ? imageBadgeBn : imageBadge}
                aspect="video"
                priority
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
