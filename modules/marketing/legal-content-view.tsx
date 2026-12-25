"use client";

import { useLocale } from "@/providers/locale-provider";
import { Container, PageBanner } from "@/components/shared";
import { LegalPillarsGrid } from "@/modules/marketing/legal-pillars-grid";
import { LegalCommitmentsStrip } from "@/modules/marketing/legal-commitments-strip";
import type { LegalPillarItem } from "@/modules/marketing/types";

const legalContent: Record<
  "bn" | "en",
  {
    banner: { eyebrow: string; title: string; description: string; badge: string };
    pillars: LegalPillarItem[];
    doTitle: string;
    doList: string[];
    dontTitle: string;
    dontList: string[];
  }
> = {
  bn: {
    banner: {
      eyebrow: "নীতিমালা ও স্বচ্ছতা",
      title: "স্বচ্ছতা, নীতিমালা ও প্রাইভেসি",
      description: "স্বাধীন গাইডেন্স ও আপনার তথ্যের শতভাগ নিরাপত্তা।",
      badge: "১০০% স্বচ্ছ",
    },
    pillars: [
      { iconKey: "shield", tag: "০৳ দালাল ফি", title: "কোনো এজেন্সি নয়", text: "শুধু স্বাধীন ম্যানপাওয়ার গাইড—চাকরি বা ভিসার গ্যারান্টি নয়।" },
      { iconKey: "key", tag: "নিজের নিয়ন্ত্রণে", title: "১০০% লিগ্যাল প্রসেস", text: "আপনার পাসপোর্ট, ইমেইল ও আবেদন সবসময় আপনার হাতে।" },
      { iconKey: "lock", tag: "ডেটা নিরাপদ", title: "তথ্যের গোপনীয়তা", text: "আপনার তথ্য কখনো তৃতীয় পক্ষের কাছে শেয়ার করা হয় না।" },
    ],
    doTitle: "আমরা যা করি",
    doList: ["অফিশিয়াল জব পোর্টাল ও সিভি গাইড", "ই-পাসপোর্ট, PCC, MOFA ও BMET তথ্য", "দালাল ও ভুয়া অফার থেকে সচেতনতা"],
    dontTitle: "আমরা যা করি না",
    dontList: ["চাকরি বা ভিসার মিথ্যা গ্যারান্টি", "মূল পাসপোর্ট জমা রাখা", "অবৈধ কমিশন বা দালালি"],
  },
  en: {
    banner: {
      eyebrow: "Legal & Privacy",
      title: "Transparency & Privacy",
      description: "Independent guidance and full protection of your data.",
      badge: "100% Transparent",
    },
    pillars: [
      { iconKey: "shield", tag: "$0 Broker Fee", title: "Not an Agency", text: "Independent manpower guidance—never guaranteed jobs or visas." },
      { iconKey: "key", tag: "Full Control", title: "100% Legal Route", text: "Your passport, email, and applications stay in your hands." },
      { iconKey: "lock", tag: "Private Data", title: "Strict Privacy", text: "Your details are never sold or shared with brokers." },
    ],
    doTitle: "What We Do",
    doList: ["Official job portal & ATS CV guidance", "e-Passport, PCC, MOFA & BMET clarity", "Scam & broker red-flag awareness"],
    dontTitle: "What We Never Do",
    dontList: ["Fake job or visa guarantees", "Hold your original passport", "Charge broker commissions"],
  },
};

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
        <LegalPillarsGrid pillars={t.pillars} />
        <LegalCommitmentsStrip
          doTitle={t.doTitle}
          doList={t.doList}
          dontTitle={t.dontTitle}
          dontList={t.dontList}
        />
      </Container>
    </>
  );
}
