"use client";

import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { BdFlagIcon } from "@/components/shared";

export function AboutFounderCollage({ isBn }: { isBn: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-3.5 xs:grid-cols-12">
      <div className="relative aspect-4/4 overflow-hidden rounded-3xl bg-[#0D1117] xs:col-span-8 xs:aspect-4/5">
        <Image
          src="/images/abdurrahman.jpg"
          alt="Abdur Rahman — Founder of HELPER"
          fill
          sizes="(max-width: 480px) 100vw, (max-width: 1024px) 66vw, 32vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-[#07130E]/90 p-3.5 text-white backdrop-blur-md">
          <p className="inline-flex items-center gap-1.5 font-display text-sm font-bold sm:text-base">
            {isBn ? "আবদুর রহমান" : "Abdur Rahman"}
            <BadgeCheck className="h-4 w-4 text-emerald-400" />
          </p>
          <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] text-white/80">
            <BdFlagIcon className="h-3 w-4" />
            {isBn ? "বাংলাদেশি ম্যানপাওয়ার গাইড" : "BD Manpower Guide"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3.5 xs:col-span-4 xs:flex xs:flex-col">
        <div className="relative min-h-36 flex-1 overflow-hidden rounded-3xl bg-muted">
          <Image
            src="/images/cv-documents-desk.jpg"
            alt="Legal documents and ATS CV"
            fill
            sizes="(max-width: 480px) 50vw, (max-width: 1024px) 33vw, 18vw"
            className="object-cover"
          />
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold text-primary-foreground">
            {isBn ? "সিভি ও ডকুমেন্ট" : "CV & Docs"}
          </span>
        </div>

        <div className="flex min-h-36 flex-1 flex-col justify-between rounded-3xl bg-secondary p-4">
          <BdFlagIcon className="h-4 w-6" />
          <div>
            <p className="font-display text-xl font-extrabold text-primary">
              {isBn ? "০৳" : "$0"}
            </p>
            <p className="text-[11px] font-semibold text-secondary-foreground">
              {isBn ? "দালাল ফি • লিগ্যাল" : "Broker Fee • Legal"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
