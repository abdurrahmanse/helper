"use client";

import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={siteConfig.name}
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      {/* Minimal Geometric H + Bangladesh Rising Sun Mark */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        <rect width="36" height="36" rx="10" fill="#006A4E" />
        <rect x="9.5" y="9" width="4.2" height="18" rx="2.1" fill="#FFFFFF" />
        <rect x="22.3" y="9" width="4.2" height="18" rx="2.1" fill="#FFFFFF" />
        <circle cx="18" cy="18" r="3.4" fill="#F42A41" />
      </svg>

      <span className="font-display text-lg font-extrabold tracking-tight text-foreground">
        {siteConfig.name}
      </span>
    </Link>
  );
}
