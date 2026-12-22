"use client";

import Image from "next/image";
import { Globe2, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/providers/locale-provider";

export function ContactInfoPanel({ locale }: { locale: Locale }) {
  const isBn = locale === "bn";

  return (
    <div className="lg:col-span-5 flex flex-col justify-between border-b border-border bg-secondary/50 p-8 text-foreground lg:border-b-0 lg:border-r sm:p-10 lg:p-12">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-primary/25">
            <Image
              src="/images/abdurrahman.jpg"
              alt="Abdur Rahman — HELPER Guidance Desk"
              fill
              sizes="48px"
              className="object-cover object-top"
            />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground">
              {isBn ? "আবদুর রহমান" : "Abdur Rahman"}
            </p>
            <p className="text-xs text-muted-foreground">
              {isBn
                ? "ফাউন্ডার • HELPER গ্লোবাল ক্যারিয়ার ডেস্ক"
                : "Founder • HELPER Global Career Desk"}
            </p>
          </div>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {isBn
            ? "আপনার গ্লোবাল ক্যারিয়ারের পরবর্তী ধাপ শুরু করুন।"
            : "Let's Map Your Next International Move."}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {isBn
            ? "সিভি, পাসপোর্ট, ডকুমেন্টেশন বা সরাসরি বিদেশি চাকরিতে আবেদন নিয়ে যেকোনো প্রশ্ন পাঠান।"
            : "Reach out with questions about CVs, documents, direct applications, or country pathways."}
        </p>
      </div>

      <div className="mt-8 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
        <p className="flex items-center gap-3">
          <Globe2 className="h-4 w-4 text-primary" />
          {isBn ? "গ্লোবাল অনলাইন গাইডেন্স ডেস্ক" : siteConfig.address}
        </p>
        <p className="flex items-center gap-3">
          <Phone className="h-4 w-4 text-primary" />
          {siteConfig.phone}
        </p>
        <p className="flex items-center gap-3">
          <Mail className="h-4 w-4 text-primary" />
          {siteConfig.email}
        </p>
      </div>
    </div>
  );
}
