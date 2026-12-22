"use client";

import { Compass } from "lucide-react";
import { useLocale } from "@/providers/locale-provider";

const marqueeItems = {
  bn: [
    "যুক্তরাজ্য • NHS ও স্কিলড ওয়ার্কার",
    "জার্মানি • চান্সেনকার্টে ও EU ব্লু কার্ড",
    "ইউএই • DHA ও হাসপাতাল ক্যারিয়ার",
    "সৌদি আরব • SCFHS ও ইঞ্জিনিয়ারিং",
    "কানাডা • এক্সপ্রেস এন্ট্রি ও PR",
    "জাপান • SSW ও টেকনোলজি",
    "ডাক্তার • নার্স • ইঞ্জিনিয়ার • আইটি • দক্ষ পেশা",
  ],
  en: [
    "United Kingdom • NHS & Skilled Worker",
    "Germany • Chancenkarte & EU Blue Card",
    "UAE • DHA & Hospital Careers",
    "Saudi Arabia • SCFHS & Engineering",
    "Canada • Express Entry & PR",
    "Japan • SSW & Technology",
    "Doctors • Nurses • Engineers • IT • Skilled Trades",
  ],
} as const;

export function CorridorMarquee() {
  const { locale } = useLocale();
  const items = marqueeItems[locale];

  return (
    <div className="relative overflow-hidden border-b border-border bg-secondary/70 py-3 text-secondary-foreground">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {[...items, ...items].map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary"
          >
            <Compass className="h-3.5 w-3.5 text-accent" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
