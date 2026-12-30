"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  BadgeCheck,
  FileBadge2,
  FileCheck2,
  FileText,
  Globe2,
  PlaneTakeoff,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { SocialLinksBar } from "@/components/shared/social-links-bar";

const ALL_CORE_SERVICES = [
  {
    step: "01",
    href: "/services/international-cv",
    icon: FileText,
    tone: "bg-primary/12 text-primary",
    titleBn: "আন্তর্জাতিক সিভি",
    titleEn: "International CV",
    subBn: "ATS ফরম্যাট",
    subEn: "ATS Ready",
  },
  {
    step: "02",
    href: "/services/passport-police",
    icon: FileBadge2,
    tone: "bg-accent/12 text-accent",
    titleBn: "পাসপোর্ট ও BMET",
    titleEn: "Passport & BMET",
    subBn: "ই-পাসপোর্ট ও PCC",
    subEn: "e-Passport & PCC",
  },
  {
    step: "03",
    href: "/services/mofa-embassy",
    icon: FileCheck2,
    tone: "bg-brand-gold-soft text-brand-gold",
    titleBn: "MOFA ও সত্যায়ন",
    titleEn: "MOFA Attestation",
    subBn: "বোর্ড ও এম্বাসি",
    subEn: "Board & Embassy",
  },
  {
    step: "04",
    href: "/services/healthcare-licensing",
    icon: Stethoscope,
    tone: "bg-brand-teal-soft text-brand-teal",
    titleBn: "ডাক্তার ও নার্স",
    titleEn: "Doctors & Nurses",
    subBn: "DataFlow ও পরীক্ষা",
    subEn: "DataFlow & Exams",
  },
  {
    step: "05",
    href: "/services/application-management",
    icon: Globe2,
    tone: "bg-primary/12 text-primary",
    titleBn: "সরাসরি আবেদন",
    titleEn: "Direct Job Apply",
    subBn: "আসল জব পোর্টাল",
    subEn: "Official Portals",
  },
  {
    step: "06",
    href: "/services/visa-predeparture",
    icon: PlaneTakeoff,
    tone: "bg-accent/12 text-accent",
    titleBn: "ওয়ার্ক ভিসা গাইড",
    titleEn: "Work Visa Guide",
    subBn: "নিরাপদ বিদেশ যাত্রা",
    subEn: "Safe Departure",
  },
] as const;

export function HeroImpactShowcase({ isBn }: { isBn: boolean }) {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      {/* Bold Bangladesh Bottle-Green Geometric Offset Layer */}
      <div
        aria-hidden="true"
        className="absolute -bottom-3 -right-3 top-5 left-5 rounded-[2rem] bg-[#006A4E]"
      />

      {/* Main Showcase Board: Cost Comparison Hero + 6-Service Legal Matrix */}
      <div className="relative space-y-4 rounded-[2rem] bg-card p-5 sm:p-6">
        {/* Highlight #1: Dramatic Broker Cost vs. Official Government Fee Comparison */}
        <div className="space-y-3 rounded-2xl bg-muted/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-foreground sm:text-[13px]">
              <ShieldCheck
                className="h-4 w-4 text-primary"
                aria-hidden="true"
              />
              {isBn ? "দালাল বনাম সরকারি খরচ" : "Broker vs. Official Cost"}
            </span>
            <span className="inline-flex items-center rounded-full bg-[#C81E32] px-3 py-1 text-xs font-bold text-white">
              {isBn ? "৮০% পর্যন্ত সাশ্রয়" : "Save Up to 80%"}
            </span>
          </div>

          {/* Visual Cost Bar 1: Brokers */}
          <div className="space-y-1.5 rounded-xl bg-accent/10 px-3.5 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground">
                <AlertTriangle
                  className="h-3.5 w-3.5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                {isBn ? "দালাল বা অসৎ এজেন্সি" : "Brokers & Middlemen"}
              </span>
              <span className="font-display text-base font-extrabold text-accent line-through sm:text-lg">
                {isBn ? "৳৫–১৫ লাখ" : "৳5–15 Lakh"}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-accent/20">
              <div className="h-full w-full rounded-full bg-[#C81E32]" />
            </div>
            <p className="text-[11px] font-semibold text-muted-foreground">
              {isBn
                ? "অতিরিক্ত কমিশন, গোপন চার্জ ও প্রতারণার ঝুঁকি"
                : "Heavy commissions, hidden fees & scam risk"}
            </p>
          </div>

          {/* Visual Cost Bar 2: HELPER Legal Official Path */}
          <div className="space-y-1.5 rounded-xl bg-[#006A4E] px-3.5 py-3 text-white">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-100">
                <BadgeCheck
                  className="h-4 w-4 shrink-0 text-white"
                  aria-hidden="true"
                />
                {isBn ? "HELPER বৈধ গাইড" : "With HELPER Guide"}
              </span>
              <span className="font-display text-base font-extrabold text-white sm:text-lg">
                {isBn ? "শুধু সরকারি ফি" : "Official Fee Only"}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/20">
              <div className="h-full w-1/5 rounded-full bg-white" />
            </div>
            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-emerald-100">
              <span>
                {isBn
                  ? "০৳ দালাল ফি • সরাসরি আবেদন"
                  : "$0 Broker Fee • Direct Official Apply"}
              </span>
              <Link
                href="/assessment"
                className="inline-flex shrink-0 items-center gap-0.5 font-bold text-white underline decoration-white/60 underline-offset-2 hover:decoration-white"
              >
                <span>{isBn ? "যাচাই করুন" : "Check Free"}</span>
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* Section Header for Complete 6-Service Interactive Matrix */}
        <div className="flex items-center justify-between gap-2 px-0.5">
          <span className="text-xs font-bold uppercase tracking-wider text-primary sm:text-[13px]">
            {isBn ? "আমাদের সম্পূর্ণ ৬টি সেবা" : "All 6 Legal HELPER Tracks"}
          </span>
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-xs font-bold text-foreground transition-colors hover:text-primary"
          >
            <span>{isBn ? "সব দেখুন" : "View All"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Complete 6-Service Interactive 2x3 Matrix */}
        <div className="grid grid-cols-2 gap-2">
          {ALL_CORE_SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.step}
                href={item.href}
                className="group flex items-start gap-2.5 rounded-2xl bg-muted/60 p-3 transition-colors hover:bg-secondary"
              >
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${item.tone}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-mono text-[11px] font-bold text-muted-foreground group-hover:text-primary">
                      {item.step}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary group-hover:opacity-100" />
                  </div>
                  <p className="truncate font-display text-xs font-bold leading-snug text-foreground sm:text-[13px]">
                    {isBn ? item.titleBn : item.titleEn}
                  </p>
                  <p className="truncate text-[11px] font-medium text-muted-foreground">
                    {isBn ? item.subBn : item.subEn}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom Brand Link & Community Row */}
        <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-3">
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-xs font-bold text-primary transition-colors hover:text-accent sm:text-[13px]"
          >
            <span>
              {isBn ? "সব সার্ভিস ও খরচের হিসাব" : "All Services & Cost Guide"}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <SocialLinksBar variant="icons" />
        </div>
      </div>
    </div>
  );
}
