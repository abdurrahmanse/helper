"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  FileBadge2,
  FileText,
  Globe2,
  ShieldCheck,
} from "lucide-react";

const HERO_MODES = [
  {
    id: "cv",
    num: "01",
    icon: FileText,
    href: "/cv-guide",
    labelBn: "আন্তর্জাতিক সিভি",
    labelEn: "International CV",
    titleBn: "বিদেশি কোম্পানির মতো ATS সিভি বানান",
    titleEn: "Build a Global ATS-Ready CV",
    descBn:
      "কোনো এজেন্সি ছাড়াই বিদেশি কোম্পানির সফটওয়্যারে পাস করার মতো সিভি নিজেই সাজিয়ে নিন ও স্কোর দেখুন।",
    descEn:
      "Structure your CV to pass international employer screening software and check your score instantly.",
    ctaBn: "সিভি স্টুডিও খুলুন",
    ctaEn: "Open CV Studio",
    accent: "bg-primary text-primary-foreground",
  },
  {
    id: "docs",
    num: "02",
    icon: FileBadge2,
    href: "/documents",
    labelBn: "পাসপোর্ট ও BMET",
    labelEn: "Passport & BMET",
    titleBn: "ই-পাসপোর্ট, PCC, MOFA ও BMET নিজেই করুন",
    titleEn: "Complete e-Passport, PCC, MOFA & BMET",
    descBn:
      "দালালকে এক টাকাও না দিয়ে সরকারি নিয়মে কোন কাগজটা কখন রেডি করবেন—ধাপে ধাপে টিক দিয়ে ট্র্যাক করুন।",
    descEn:
      "Follow the exact legal Bangladesh document sequence yourself—no brokers, auto-saved checklist.",
    ctaBn: "ডকুমেন্ট চেকলিস্ট দেখুন",
    ctaEn: "Open Document Tracker",
    accent: "bg-accent text-accent-foreground",
  },
  {
    id: "apply",
    num: "03",
    icon: Globe2,
    href: "/destinations",
    labelBn: "সরাসরি আবেদন",
    labelEn: "Direct Apply",
    titleBn: "বিশ্বের ১৯০+ দেশে সরাসরি কোম্পানিতে এপ্লাই",
    titleEn: "Apply Directly in 190+ Countries",
    descBn:
      "ইউরোপ, ইউকে, কানাডা, জাপান বা মধ্যপ্রাচ্য—আসল জব পোর্টাল চিনে নিজেই বৈধভাবে আবেদন শিখুন।",
    descEn:
      "Europe, UK, Canada, Japan, or GCC—use verified employer portals and avoid fake broker traps.",
    ctaBn: "সব দেশের গাইড দেখুন",
    ctaEn: "Explore Destinations",
    accent: "bg-[#006A4E] text-white",
  },
] as const;

export function HeroInteractiveConsole({ isBn }: { isBn: boolean }) {
  const [activeId, setActiveId] =
    React.useState<(typeof HERO_MODES)[number]["id"]>("cv");
  const active = HERO_MODES.find((m) => m.id === activeId) ?? HERO_MODES[0];
  const ActiveIcon = active.icon;

  return (
    <div className="overflow-hidden rounded-[2rem] bg-card/95 p-5 sm:p-6">
      {/* Interactive Mode Tabs */}
      <div
        role="tablist"
        aria-label={isBn ? "কীভাবে শুরু করবেন" : "Choose your starting step"}
        className="grid grid-cols-3 gap-1.5 rounded-2xl bg-muted/75 p-1.5"
      >
        {HERO_MODES.map((mode) => {
          const isSelected = mode.id === active.id;
          return (
            <button
              key={mode.id}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => setActiveId(mode.id)}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2.5 text-xs font-bold transition-colors cursor-pointer sm:text-[13px] ${
                isSelected
                  ? "bg-[#006A4E] text-white"
                  : "text-foreground/80 hover:bg-card hover:text-foreground"
              }`}
            >
              <span className="font-mono opacity-75">{mode.num}</span>
              <span className="truncate">
                {isBn ? mode.labelBn : mode.labelEn}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Mode Content Stage */}
      <div
        key={active.id}
        role="tabpanel"
        className="hero-fade-up mt-5 space-y-4"
      >
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${active.accent}`}
          >
            <ActiveIcon className="h-5 w-5" />
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-mono text-xs font-bold text-primary">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" />
            {isBn ? "০৳ দালাল ফি" : "$0 Broker Fee"}
          </span>
        </div>

        <div className="space-y-2">
          <h2 className="font-display text-xl font-extrabold leading-snug text-foreground sm:text-2xl">
            {isBn ? active.titleBn : active.titleEn}
          </h2>
          <p className="type-body">
            {isBn ? active.descBn : active.descEn}
          </p>
        </div>

        <Link
          href={active.href}
          className="group flex items-center justify-between rounded-2xl bg-[#006A4E] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#00553E]"
        >
          <span>{isBn ? active.ctaBn : active.ctaEn}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </div>
  );
}
