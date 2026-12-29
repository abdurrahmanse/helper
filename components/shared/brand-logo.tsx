"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BdFlagIcon } from "@/components/shared/bd-flag-backdrop";
import { useI18n } from "@/providers/locale-provider";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  const { t } = useI18n();

  return (
    <Link
      href="/"
      aria-label={siteConfig.name}
      className={cn("group inline-flex shrink-0 items-center gap-3", className)}
    >
      {/* Iconic Hand-Drawable Brand Mark: Architectural H Bridge + Rising Bengal Sun */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        <rect width="40" height="40" rx="11" fill="#006A4E" />
        {/* Rising Bengal Sun perched in the upper arch of H */}
        <circle cx="20" cy="13.5" r="4.2" fill="#F42A41" />
        {/* Left & Right Pillars + Forward Crossbar */}
        <rect x="9.5" y="10" width="4.4" height="20" rx="2.2" fill="#FFFFFF" />
        <rect x="26.1" y="10" width="4.4" height="20" rx="2.2" fill="#FFFFFF" />
        <rect x="12" y="20.2" width="16" height="4.2" rx="2.1" fill="#FFFFFF" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="inline-flex items-center gap-1.5 font-display text-lg font-extrabold tracking-[0.06em] text-foreground">
          {siteConfig.name}
          <BdFlagIcon className="h-3.5 w-5" />
        </span>
        <span className="mt-1 min-w-[134px] whitespace-nowrap text-[11px] font-bold tracking-wider text-muted-foreground">
          {t("common.fromBangladesh")}
        </span>
      </span>
    </Link>
  );
}
