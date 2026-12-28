"use client";

import Image from "next/image";
import { BdFlagIcon } from "@/components/shared/bd-flag-backdrop";
import { SocialLinksBar } from "@/components/shared/social-links-bar";

export function HeroMentorBar({ label }: { label: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1.5 pr-3.5 text-xs font-semibold text-foreground shadow-xs">
        <span className="relative h-6 w-6 overflow-hidden rounded-full border border-primary/40">
          <Image
            src="/images/abdurrahman.webp"
            alt="Abdur Rahman — Founder of HELPER"
            fill
            sizes="24px"
            className="object-cover object-top"
          />
        </span>
        <span>{label}</span>
        <BdFlagIcon />
      </span>
      <SocialLinksBar variant="pills" />
    </div>
  );
}
