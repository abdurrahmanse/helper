"use client";

import Image from "next/image";
import {
  BadgeCheck,
  Briefcase,
  FileCheck2,
  Globe2,
  Play,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import type { PageBannerVariant } from "@/components/shared/page-banner";

interface PageBannerVisualProps {
  variant: PageBannerVariant;
  isBn: boolean;
  imageSrc?: string;
  imageAlt?: string;
  badge?: string;
}

export function PageBannerVisual({
  variant,
  isBn,
  imageSrc,
  imageAlt,
  badge,
}: PageBannerVisualProps) {
  if (variant === "services") {
    return (
      <div className="grid grid-cols-1 gap-3 xs:grid-cols-12">
        <div className="relative aspect-16/10 overflow-hidden rounded-3xl bg-[#0D1117] xs:col-span-7 xs:aspect-4/5">
          <Image
            src="/images/cv-documents-desk.jpg"
            alt="International CV and legal documents"
            fill
            preload
            sizes="(max-width: 480px) 100vw, (max-width: 1024px) 60vw, 30vw"
            className="object-cover"
          />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-brand-teal px-3 py-1 text-[11px] font-bold text-white">
            <FileCheck2 className="h-3.5 w-3.5" />
            {isBn ? "ATS সিভি" : "ATS CV"}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 xs:col-span-5 xs:flex xs:flex-col">
          <div className="relative min-h-36 flex-1 overflow-hidden rounded-3xl bg-card">
            <Image
              src="/images/visual-cv-passport.svg"
              alt="Passport and BMET legal clearance"
              fill
              sizes="(max-width: 480px) 50vw, (max-width: 1024px) 40vw, 20vw"
              className="object-cover"
            />
            <span className="absolute bottom-2.5 left-2.5 rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold text-white">
              {isBn ? "পাসপোর্ট ও BMET" : "Passport & BMET"}
            </span>
          </div>
          <div className="relative min-h-36 flex-1 overflow-hidden rounded-3xl bg-card">
            <Image
              src="/images/visual-direct-apply.svg"
              alt="Direct overseas job applications"
              fill
              sizes="(max-width: 480px) 50vw, (max-width: 1024px) 40vw, 20vw"
              className="object-cover"
            />
            <span className="absolute bottom-2.5 left-2.5 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold text-primary-foreground">
              {isBn ? "সরাসরি আবেদন" : "Direct Apply"}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "professions") {
    return (
      <div className="grid grid-cols-2 gap-3.5">
        <div className="relative aspect-3/4 overflow-hidden rounded-3xl bg-muted">
          <Image
            src="/images/visual-healthcare.svg"
            alt="Bangladeshi doctors and nurses abroad"
            fill
            preload
            sizes="(max-width: 1024px) 50vw, 22vw"
            className="object-cover"
          />
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-brand-teal px-2.5 py-1 text-[10px] font-bold text-white">
            <Stethoscope className="h-3 w-3" />
            {isBn ? "হেলথকেয়ার" : "Healthcare"}
          </span>
        </div>
        <div className="relative mt-6 aspect-3/4 overflow-hidden rounded-3xl bg-muted">
          <Image
            src="/images/engineering-tech.jpg"
            alt="Bangladeshi engineers and skilled trades"
            fill
            sizes="(max-width: 1024px) 50vw, 22vw"
            className="object-cover"
          />
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold text-white">
            <Briefcase className="h-3 w-3" />
            {isBn ? "ইঞ্জিনিয়ারিং ও টেক" : "Eng & Tech"}
          </span>
        </div>
      </div>
    );
  }

  if (variant === "destinations") {
    return (
      <div className="relative aspect-16/10 overflow-hidden rounded-3xl bg-[#0D1117]">
        <Image
          src="/images/country-uk-europe.jpg"
          alt="Worldwide open career destinations"
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 48vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-brand-teal px-3.5 py-1.5 text-xs font-bold text-white">
          <Globe2 className="h-4 w-4" />
          {isBn ? "১৯০+ দেশ • কোনো সীমা নেই" : "190+ Countries • Open Worldwide"}
        </div>
        <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#0D1117]/85 px-4 py-3 text-white backdrop-blur-md">
          <span className="inline-flex items-center gap-2 text-xs font-bold">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            {isBn ? "১০০% লিগ্যাল ও কম খরচে বিদেশ" : "100% Legal & Low-Cost"}
          </span>
          <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold text-white">
            {isBn ? "সরাসরি গাইড" : "DIRECT GUIDE"}
          </span>
        </div>
      </div>
    );
  }

  if (variant === "videos") {
    return (
      <div className="relative aspect-16/10 overflow-hidden rounded-3xl bg-[#0D1117]">
        <Image
          src="/images/country-gulf-canada.jpg"
          alt="HELPER YouTube and Facebook video studio"
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 48vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#DC2626] px-3 py-1 text-[11px] font-bold text-white">
          <Play className="h-3 w-3 fill-current" />
          {isBn ? "ফ্রি ভিডিও গাইড" : "Free Video Guides"}
        </span>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0D1117]">
            <Play className="ml-1 h-7 w-7 fill-current" />
          </span>
        </div>
      </div>
    );
  }

  if (variant === "contact") {
    return (
      <div className="relative aspect-16/10 overflow-hidden rounded-3xl bg-card">
        <Image
          src="/images/hero-global-routes.svg"
          alt="HELPER Bangladesh to Worldwide desk"
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 42vw"
          className="object-cover"
        />
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl bg-card/95 p-3.5 backdrop-blur-md">
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-brand-teal">
              <Image
                src="/images/abdurrahman.jpg"
                alt="Abdur Rahman — HELPER"
                fill
                sizes="40px"
                className="object-cover object-top"
              />
            </div>
            <div className="min-w-0">
              <p className="inline-flex items-center gap-1 truncate text-xs font-bold text-foreground">
                {isBn ? "আবদুর রহমান" : "Abdur Rahman"}
                <BadgeCheck className="h-3.5 w-3.5 text-brand-teal" />
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                {isBn ? "ম্যানপাওয়ার গাইডেন্স ডেস্ক" : "Manpower Guidance Desk"}
              </p>
            </div>
          </div>
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand-teal" />
        </div>
      </div>
    );
  }

  if (!imageSrc) return null;

  return (
    <div className="relative aspect-16/10 overflow-hidden rounded-3xl bg-[#0D1117]">
      <Image
        src={imageSrc}
        alt={imageAlt ?? "HELPER visual"}
        fill
        preload
        sizes="(max-width: 1024px) 100vw, 42vw"
        className="object-cover"
      />
      {badge && (
        <span className="absolute left-3.5 top-3.5 rounded-full bg-card/95 px-3 py-1 text-[11px] font-bold text-foreground">
          {badge}
        </span>
      )}
    </div>
  );
}
