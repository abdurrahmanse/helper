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
      className={cn("inline-flex items-center gap-2.5 group", className)}
    >
      {/* Bespoke Bangladesh Flag Crest Emblem */}
      <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-[#006A4E] shadow-sm ring-1 ring-black/10 transition-transform duration-200 group-hover:scale-105">
        <span
          aria-hidden="true"
          className="absolute h-5 w-5 rounded-full bg-[#F42A41]"
        />
        <span className="relative font-display text-base font-black tracking-tight text-white">
          H
        </span>
      </span>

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
