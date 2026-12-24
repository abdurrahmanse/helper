"use client";

import {
  CheckCircle2,
  KeyRound,
  Lock,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { useLocale } from "@/providers/locale-provider";
import {
  BdFlagBackdrop,
  BdFlagIcon,
  Container,
  PageBanner,
} from "@/components/shared";

const legalContent = {
  bn: {
    banner: {
      eyebrow: "নীতিমালা ও স্বচ্ছতা",
      title: "স্বচ্ছতা, নীতিমালা ও প্রাইভেসি",
      description: "স্বাধীন গাইডেন্স ও আপনার তথ্যের শতভাগ নিরাপত্তা।",
      badge: "১০০% স্বচ্ছ",
    },
    pillars: [
      {
        icon: ShieldCheck,
        iconBg: "bg-primary text-primary-foreground",
        tag: "০৳ দালাল ফি",
        tagClass: "bg-brand-teal-soft text-brand-teal",
        title: "কোনো এজেন্সি নয়",
        text: "শুধু স্বাধীন ম্যানপাওয়ার গাইড ও ফ্রি শিক্ষা—চাকরি বা ভিসার গ্যারান্টি নয়।",
      },
      {
        icon: KeyRound,
        iconBg: "bg-accent text-white",
        tag: "নিজের নিয়ন্ত্রণে",
        tagClass: "bg-accent/10 text-accent",
        title: "১০০% লিগ্যাল প্রসেস",
        text: "আপনার পাসপোর্ট, ইমেইল ও আবেদন সবসময় আপনার নিজের হাতেই থাকবে।",
      },
      {
        icon: Lock,
        iconBg: "bg-brand-gold text-white",
        tag: "ডেটা নিরাপদ",
        tagClass: "bg-brand-gold/12 text-brand-gold",
        title: "তথ্যের গোপনীয়তা",
        text: "আপনার নাম বা নম্বর কখনো তৃতীয় পক্ষের কাছে বিক্রি বা শেয়ার করা হয় না।",
      },
    ],
    doTitle: "আমরা যা করি",
    doList: [
      "অফিশিয়াল জব পোর্টাল ও সিভি গাইড",
      "ই-পাসপোর্ট, PCC, MOFA ও BMET তথ্য",
      "দালাল ও ভুয়া অফার থেকে সচেতনতা",
    ],
    dontTitle: "আমরা যা করি না",
    dontList: [
      "চাকরি বা ভিসার মিথ্যা গ্যারান্টি",
      "মূল পাসপোর্ট জমা রাখা",
      "অবৈধ কমিশন বা দালালি",
    ],
  },
  en: {
    banner: {
      eyebrow: "Legal & Privacy",
      title: "Transparency & Privacy",
      description: "Independent guidance and full protection of your data.",
      badge: "100% Transparent",
    },
    pillars: [
      {
        icon: ShieldCheck,
        iconBg: "bg-primary text-primary-foreground",
        tag: "$0 Broker Fee",
        tagClass: "bg-brand-teal-soft text-brand-teal",
        title: "Not an Agency",
        text: "Independent manpower guidance only—never guaranteed jobs or visas.",
      },
      {
        icon: KeyRound,
        iconBg: "bg-accent text-white",
        tag: "Full Control",
        tagClass: "bg-accent/10 text-accent",
        title: "100% Legal Route",
        text: "Your passport, email, and applications always stay in your hands.",
      },
      {
        icon: Lock,
        iconBg: "bg-brand-gold text-white",
        tag: "Private Data",
        tagClass: "bg-brand-gold/12 text-brand-gold",
        title: "Strict Privacy",
        text: "Your contact details are never sold or shared with third-party brokers.",
      },
    ],
    doTitle: "What We Do",
    doList: [
      "Official job portal & ATS CV guidance",
      "e-Passport, PCC, MOFA & BMET clarity",
      "Scam & broker red-flag awareness",
    ],
    dontTitle: "What We Never Do",
    dontList: [
      "Fake job or visa guarantees",
      "Hold your original passport",
      "Charge broker commissions",
    ],
  },
} as const;

export function LegalContentView() {
  const { locale } = useLocale();
  const t = legalContent[locale];

  return (
    <>
      <PageBanner
        eyebrow={t.banner.eyebrow}
        title={t.banner.title}
        description={t.banner.description}
        imageSrc="/images/cv-documents-desk.jpg"
        imageAlt="Legal transparency and verified documentation"
        imageBadge={t.banner.badge}
      />

      <Container className="space-y-12 py-12 sm:py-16">
        {/* 3 Clean Visual Trust Pillars */}
        <div className="grid gap-5 md:grid-cols-3">
          {t.pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex flex-col justify-between gap-5 rounded-3xl bg-card p-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${pillar.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold ${pillar.tagClass}`}
                  >
                    {pillar.tag}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="type-card text-foreground">{pillar.title}</h2>
                  <p className="type-body">{pillar.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Do vs. Never-Do Commitment Strip */}
        <div className="grid gap-5 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl bg-secondary/65 p-6 sm:p-8 space-y-4">
            <BdFlagBackdrop variant="card" pattern="horizon" />
            <div className="relative z-10 flex items-center gap-2">
              <BdFlagIcon />
              <h3 className="type-card text-foreground">{t.doTitle}</h3>
            </div>
            <ul className="relative z-10 space-y-2.5">
              {t.doList.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-2xl bg-card/90 px-4 py-3 text-sm font-medium text-foreground"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-card p-6 sm:p-8 space-y-4">
            <h3 className="type-card text-foreground">{t.dontTitle}</h3>
            <ul className="space-y-2.5">
              {t.dontList.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-2xl bg-muted/55 px-4 py-3 text-sm font-medium text-foreground"
                >
                  <XCircle className="h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </>
  );
}
