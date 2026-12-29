"use client";

import Link from "next/link";
import { ChevronRight, Home, Sparkles } from "lucide-react";
import { BdFlagBackdrop } from "@/components/shared/bd-flag-backdrop";
import { Container } from "@/components/shared/container";
import { PageBannerExtras } from "@/components/shared/page-banner-extras";
import { PageBannerVisual } from "@/components/shared/page-banner-visuals";
import { pageBannerVariantStyles } from "@/components/shared/styles";
import type {
  PageBannerProps,
  PageBannerVariant,
} from "@/components/shared/types";
import { useI18n } from "@/providers/locale-provider";

export type { PageBannerVariant };

export function PageBanner({
  variant = "default",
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
  const { isBn, t } = useI18n();
  const cfg = pageBannerVariantStyles[variant];

  const resolvedEyebrow = isBn && eyebrowBn ? eyebrowBn : eyebrow;
  const resolvedTitle = isBn && titleBn ? titleBn : title;
  const resolvedDescription =
    isBn && descriptionBn ? descriptionBn : description;
  const resolvedBadge = isBn && imageBadgeBn ? imageBadgeBn : imageBadge;

  const hasVisual = variant !== "default" || Boolean(imageSrc);

  return (
    <section className={`relative overflow-hidden py-8 xs:py-10 sm:py-14 lg:py-16 ${cfg.bg}`}>
      <BdFlagBackdrop variant="banner" pattern={cfg.pattern} />
      <Container className="relative z-10">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div
            className={hasVisual ? `space-y-5 ${cfg.leftSpan}` : "max-w-3xl space-y-5"}
          >
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-full bg-background/95 px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary sm:text-[13px]"
              >
                <Home className="h-3.5 w-3.5" />
                {t("common.home")}
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal-soft px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-teal sm:text-[13px]">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                {resolvedEyebrow}
              </span>
            </div>

            <h1 className="type-hero text-foreground">{resolvedTitle}</h1>
            <p className="type-lead max-w-xl">{resolvedDescription}</p>

            <PageBannerExtras variant={variant} />
            {children && <div className="pt-2">{children}</div>}
          </div>

          {hasVisual && (
            <div className={cfg.rightSpan}>
              <PageBannerVisual
                variant={variant}
                imageSrc={imageSrc}
                imageAlt={imageAlt ?? resolvedTitle}
                badge={resolvedBadge}
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
