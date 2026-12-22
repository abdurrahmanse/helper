"use client";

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
    <section className="relative overflow-hidden border-b border-border bg-radial-glow py-12 sm:py-16">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-3.5 xs:px-4 sm:px-6 lg:px-8 xl:px-10 2xl:max-w-[1400px]">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className={imageSrc ? "lg:col-span-7 space-y-3" : "max-w-3xl space-y-3"}>
            <Badge variant="accent" className="uppercase tracking-wider text-[11px]">
              {isBn && eyebrowBn ? eyebrowBn : eyebrow}
            </Badge>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {isBn && titleBn ? titleBn : title}
            </h1>
            <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
              {isBn && descriptionBn ? descriptionBn : description}
            </p>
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
