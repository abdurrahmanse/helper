"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BdFlagIcon } from "@/components/shared/bd-flag-backdrop";
import { useLocale } from "@/providers/locale-provider";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  const { locale } = useLocale();

  return (
    <Link
      href="/"
      aria-label={siteConfig.name}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      {/* Ultra-Simple Hand-Drawable Mark: Green Square + Red Sun + Clean H */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        <rect width="36" height="36" rx="10" fill="#006A4E" />
        <circle cx="18" cy="18" r="10.5" fill="#F42A41" />
        <path
          d="M14 12V24M22 12V24M14 18H22"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="inline-flex items-center gap-1.5 font-display text-base font-extrabold tracking-wide text-foreground">
          {siteConfig.name}
          <BdFlagIcon className="h-3 w-4" />
        </span>
        <span className="mt-0.5 text-[10px] font-semibold tracking-wider text-muted-foreground">
          {locale === "bn" ? "বাংলাদেশ থেকে বিশ্বব্যাপী" : "From Bangladesh"}
        </span>
      </span>
    </Link>
  );
}
