"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SocialLinksBar } from "@/components/shared/social-links-bar";

const ALL_CORE_SERVICES = [
  {
    step: "01",
    href: "/services/international-cv",
    titleBn: "আন্তর্জাতিক সিভি",
    titleEn: "International CV",
  },
  {
    step: "02",
    href: "/services/passport-police",
    titleBn: "পাসপোর্ট ও BMET",
    titleEn: "Passport & BMET",
  },
  {
    step: "03",
    href: "/services/mofa-embassy",
    titleBn: "MOFA ও সত্যায়ন",
    titleEn: "MOFA Attestation",
  },
  {
    step: "04",
    href: "/services/healthcare-licensing",
    titleBn: "ডাক্তার ও নার্স",
    titleEn: "Doctors & Nurses",
  },
  {
    step: "05",
    href: "/services/application-management",
    titleBn: "সরাসরি আবেদন",
    titleEn: "Direct Job Apply",
  },
  {
    step: "06",
    href: "/services/visa-predeparture",
    titleBn: "ওয়ার্ক ভিসা গাইড",
    titleEn: "Work Visa Guide",
  },
] as const;

export function HeroImpactShowcase({ isBn }: { isBn: boolean }) {
  return (
    <div className="mx-auto w-full max-w-lg lg:max-w-none">
      <div className="rounded-3xl border border-foreground/10 bg-card/95 p-6 sm:p-7">
        {/* Top Row: Minimal Label + Savings Tag */}
        <div className="flex items-center justify-between gap-2 pb-5">
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {isBn ? "দালাল বনাম সরকারি খরচ" : "Broker vs. Official Cost"}
          </span>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
            {isBn ? "৮০% পর্যন্ত সাশ্রয়" : "Save Up to 80%"}
          </span>
        </div>

        {/* Minimal Split Cost Comparison */}
        <div className="grid grid-cols-2 divide-x divide-foreground/10 border-y border-foreground/10 py-5">
          <div className="pr-4">
            <p className="text-xs font-semibold text-muted-foreground">
              {isBn ? "দালাল ধরলে" : "With Brokers"}
            </p>
            <p className="mt-1 font-display text-xl font-extrabold text-accent line-through sm:text-2xl">
              {isBn ? "৳৫–১৫ লাখ" : "৳5–15 Lakh"}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {isBn ? "অতিরিক্ত কমিশন ও ঝুঁকি" : "Hidden fees & risk"}
            </p>
          </div>

          <div className="pl-4 sm:pl-5">
            <p className="text-xs font-semibold text-primary">
              {isBn ? "HELPER গাইডে" : "With HELPER"}
            </p>
            <p className="mt-1 font-display text-xl font-extrabold text-foreground sm:text-2xl">
              {isBn ? "শুধু সরকারি ফি" : "Official Fee Only"}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {isBn ? "০৳ দালাল ফি" : "$0 Broker Fee"}
            </p>
          </div>
        </div>

        {/* Minimal 6-Service List */}
        <div className="py-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {isBn ? "৬টি বৈধ সেবা" : "6 Legal Services"}
            </span>
            <Link
              href="/services"
              className="inline-flex items-center gap-1 text-xs font-bold text-primary transition-colors hover:text-accent"
            >
              <span>{isBn ? "সব দেখুন" : "View All"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 sm:gap-x-3 sm:gap-y-1">
            {ALL_CORE_SERVICES.map((item) => (
              <Link
                key={item.step}
                href={item.href}
                className="group flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 transition-colors hover:bg-muted/70"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-primary">
                    {item.step}
                  </span>
                  <span className="truncate text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                    {isBn ? item.titleBn : item.titleEn}
                  </span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-50 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </div>

        {/* Minimal Footer */}
        <div className="flex items-center justify-between gap-2 border-t border-foreground/10 pt-4">
          <Link
            href="/assessment"
            className="inline-flex items-center gap-1 text-xs font-bold text-foreground transition-colors hover:text-primary sm:text-[13px]"
          >
            <span>{isBn ? "ফ্রি যোগ্যতা যাচাই" : "Free Eligibility Check"}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-primary" />
          </Link>
          <SocialLinksBar variant="icons" />
        </div>
      </div>
    </div>
  );
}
