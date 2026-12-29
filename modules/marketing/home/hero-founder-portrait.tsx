"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { APP_IMAGES } from "@/constants";
import { BdFlagIcon } from "@/components/shared/bd-flag-backdrop";
import { SocialLinksBar } from "@/components/shared/social-links-bar";

export function HeroFounderPortrait({
  isBn,
  tagline,
}: {
  isBn: boolean;
  tagline: string;
}) {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      {/* Editorial Geometric Bottle-Green Offset Accent Layer */}
      <div
        aria-hidden="true"
        className="absolute -bottom-3 -right-3 top-6 left-6 rounded-[2.25rem] bg-[#006A4E]"
      />

      {/* Main Founder Portrait Frame */}
      <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[2.25rem] bg-[#0D1117]">
        <Image
          src={APP_IMAGES.founderPortrait}
          alt="Abdur Rahman — HELPER Bangladesh Manpower & Career Guide"
          fill
          preload
          fetchPriority="high"
          quality={80}
          sizes="(max-width: 1024px) 92vw, 40vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-black/22" />

        {/* Top Verified Identity Pill */}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-full bg-card/95 px-3.5 py-1.5 text-xs font-bold text-foreground transition-colors hover:bg-card sm:text-[13px]"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#25D366]"
            />
            <span>{isBn ? "আবদুর রহমান" : "Abdur Rahman"}</span>
            <BadgeCheck className="h-4 w-4 text-primary" />
            <BdFlagIcon className="h-3 w-4.5" />
          </Link>

          <Link
            href="/about"
            aria-label={isBn ? "আমার সম্পর্কে" : "About Abdur Rahman"}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-card/95 text-foreground transition-transform duration-200 hover:scale-105 hover:bg-accent hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Bottom Founder Mission & Social Proof Card */}
        <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#09110E]/92 p-4 text-white">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#F42A41]"
                />
                {isBn ? "বাংলাদেশ ম্যানপাওয়ার গাইড" : "Bangladesh Career Guide"}
              </p>
              <p className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-white/95">
                {tagline}
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/12 pt-3">
            <span className="text-xs font-semibold text-emerald-200">
              {isBn ? "ফ্রি গাইড দেখুন:" : "Watch free guides:"}
            </span>
            <SocialLinksBar variant="icons" size="sm" />
          </div>
        </div>
      </div>
    </div>
  );
}
