"use client";

import Image from "next/image";
import { BdFlagIcon } from "@/components/shared/bd-flag-backdrop";
import { SocialLinksBar } from "@/components/shared/social-links-bar";

export function HeroMentorBar({ label }: { label: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="inline-flex items-center gap-2.5 rounded-full bg-card py-1.5 pl-1.5 pr-4 text-xs font-bold text-foreground sm:text-[13px]">
        <span className="relative h-7 w-7 shrink-0">
          <Image
            src="/images/abdurrahman.webp"
            alt="Abdur Rahman — Founder of HELPER"
            fill
            sizes="28px"
            className="rounded-full object-cover object-top"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#25D366] ring-2 ring-card"
          />
        </span>
        <span>{label}</span>
        <BdFlagIcon />
      </span>
      <SocialLinksBar variant="pills" />
    </div>
  );
}
