"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Compass,
  FileBadge2,
  FileText,
  Globe2,
  ShieldCheck,
} from "lucide-react";
import { SocialLinksBar } from "@/components/shared/social-links-bar";

const QUICK_SERVICES = [
  {
    href: "/cv-guide",
    icon: FileText,
    tone: "bg-primary/12 text-primary",
    titleBn: "আন্তর্জাতিক সিভি",
    titleEn: "International CV",
    subBn: "ATS স্কোর ও ফরম্যাট",
    subEn: "ATS Score & Layout",
  },
  {
    href: "/documents",
    icon: FileBadge2,
    tone: "bg-accent/12 text-accent",
    titleBn: "পাসপোর্ট ও BMET",
    titleEn: "Passport & BMET",
    subBn: "সরকারি কাগজপত্র",
    subEn: "Legal Checklist",
  },
  {
    href: "/destinations",
    icon: Globe2,
    tone: "bg-brand-gold-soft text-brand-gold",
    titleBn: "১৯০+ দেশের গাইড",
    titleEn: "190+ Countries",
    subBn: "সরাসরি আবেদন পথ",
    subEn: "Direct Job Routes",
  },
  {
    href: "/assessment",
    icon: Compass,
    tone: "bg-brand-teal-soft text-brand-teal",
    titleBn: "ফ্রি প্রস্তুতি যাচাই",
    titleEn: "Free Readiness",
    subBn: "২ মিনিটে রোডম্যাপ",
    subEn: "2-Min Roadmap",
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

      {/* Brand Value & Service Showcase Board */}
      <div className="relative space-y-5 rounded-[2rem] bg-card p-6 sm:p-7">
        {/* Top Brand Promise Strip */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary sm:text-[13px]">
            <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
            {isBn ? "আপনার যে উপকার হয়" : "How HELPER Helps You"}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
            {isBn ? "০৳ দালাল ফি" : "$0 Broker Fee"}
          </span>
        </div>

        {/* Instant Visual Savings Comparison Banner */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl bg-accent/10 p-3.5">
            <p className="text-xs font-semibold text-muted-foreground">
              {isBn ? "দালাল ধরলে খরচ" : "With Brokers"}
            </p>
            <p className="mt-1 font-display text-lg font-extrabold text-accent line-through sm:text-xl">
              {isBn ? "৳৫–১৫ লাখ" : "৳5–15 Lakh"}
            </p>
          </div>

          <div className="rounded-2xl bg-[#006A4E] p-3.5 text-white">
            <p className="text-xs font-semibold text-emerald-100">
              {isBn ? "HELPER গাইডে" : "With HELPER"}
            </p>
            <p className="mt-1 font-display text-lg font-extrabold text-white sm:text-xl">
              {isBn ? "শুধু সরকারি ফি" : "Official Fee Only"}
            </p>
          </div>
        </div>

        {/* 4 Core Services Quick-Access Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          {QUICK_SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between gap-2.5 rounded-2xl bg-muted/60 p-3.5 transition-colors hover:bg-secondary"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl ${item.tone}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold leading-snug text-foreground">
                    {isBn ? item.titleBn : item.titleEn}
                  </p>
                  <p className="text-xs font-medium text-muted-foreground">
                    {isBn ? item.subBn : item.subEn}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom Brand Community Row */}
        <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-3.5">
          <span className="text-xs font-semibold text-muted-foreground">
            {isBn ? "ফ্রি ভিডিও গাইড দেখুন:" : "Free video guides:"}
          </span>
          <SocialLinksBar variant="icons" />
        </div>
      </div>
    </div>
  );
}
