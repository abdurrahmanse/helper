"use client";

import Link from "next/link";
import { Compass } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/providers/locale-provider";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  const { locale } = useLocale();

  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 group", className)}
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#006A4E] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
        <Compass className="h-5 w-5" />
        <span
          aria-hidden="true"
          className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-background bg-[#F42A41]"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-extrabold tracking-wide text-foreground">
          {siteConfig.name}
        </span>
        <span className="text-[10px] font-medium tracking-wider text-muted-foreground">
          {locale === "bn" ? "বাংলাদেশি ম্যানপাওয়ার গাইড" : "BD Manpower Guide"}
        </span>
      </span>
    </Link>
  );
}
