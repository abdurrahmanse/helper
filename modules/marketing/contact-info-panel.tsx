"use client";

import * as React from "react";
import Image from "next/image";
import { BadgeCheck, Check, Copy, Globe2, Mail, Phone } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/config/site";
import { useCopyToClipboard } from "@/hooks";
import { BdFlagBackdrop, BdFlagIcon } from "@/components/shared/bd-flag-backdrop";
import { SocialLinksBar } from "@/components/shared/social-links-bar";
import type { Locale } from "@/providers/locale-provider";

export function ContactInfoPanel({ locale }: { locale: Locale }) {
  const isBn = locale === "bn";
  const [, copy] = useCopyToClipboard();
  const [copiedKey, setCopiedKey] = React.useState<"email" | "phone" | null>(
    null
  );

  const handleCopy = async (key: "email" | "phone", value: string) => {
    const ok = await copy(value);
    if (ok) {
      setCopiedKey(key);
      toast.success(
        isBn
          ? key === "email"
            ? "ইমেইল কপি হয়েছে!"
            : "হোয়াটসঅ্যাপ নম্বর কপি হয়েছে!"
          : key === "email"
            ? "Email copied to clipboard!"
            : "WhatsApp number copied!"
      );
      window.setTimeout(() => setCopiedKey(null), 1800);
    }
  };

  return (
    <div className="relative flex flex-col justify-between overflow-hidden border-b border-border bg-secondary/50 p-8 text-foreground sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-12">
      <BdFlagBackdrop variant="card" pattern="sunburst" />
      <div className="relative z-10 space-y-4">
        <div className="flex items-center gap-3">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-accent/35">
            <Image
              src="/images/abdurrahman.jpg"
              alt="Abdur Rahman — HELPER Guidance Desk"
              fill
              sizes="48px"
              className="object-cover object-top"
            />
          </div>
          <div>
            <p className="inline-flex items-center gap-1.5 text-sm font-bold text-foreground">
              {isBn ? "আবদুর রহমান" : "Abdur Rahman"}
              <BadgeCheck className="h-4 w-4 text-brand-teal" />
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <BdFlagIcon className="h-3 w-4" />
              {isBn
                ? "বাংলাদেশি ম্যানপাওয়ার গাইডেন্স ডেস্ক"
                : "Bangladesh Manpower Desk"}
            </p>
          </div>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {isBn
            ? "সরাসরি যোগাযোগ করুন।"
            : "Let's Map Your Next Move."}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {isBn
            ? "সিভি, পাসপোর্ট, ডকুমেন্টেশন বা বিদেশি চাকরিতে আবেদন নিয়ে প্রশ্ন পাঠান।"
            : "Reach out for CV, document processing, or direct global job guidance."}
        </p>
      </div>

      <div className="relative z-10 mt-8 space-y-2.5 border-t border-border pt-6 text-sm text-muted-foreground">
        <p className="flex items-center gap-3 px-2.5 py-1">
          <Globe2 className="h-4 w-4 shrink-0 text-brand-teal" />
          <span>{isBn ? "গ্লোবাল অনলাইন গাইডেন্স ডেস্ক" : siteConfig.address}</span>
        </p>

        <button
          type="button"
          onClick={() => handleCopy("phone", `+${siteConfig.whatsappNumber}`)}
          className="flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left transition-colors hover:bg-background/70 hover:text-foreground cursor-pointer"
        >
          <span className="flex items-center gap-3">
            <Phone className="h-4 w-4 shrink-0 text-[#15803d] dark:text-[#4ade80]" />
            <span>{siteConfig.phone}</span>
          </span>
          {copiedKey === "phone" ? (
            <Check className="h-3.5 w-3.5 text-brand-teal" />
          ) : (
            <Copy className="h-3.5 w-3.5 opacity-60" />
          )}
        </button>

        <button
          type="button"
          onClick={() => handleCopy("email", siteConfig.email)}
          className="flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left transition-colors hover:bg-background/70 hover:text-foreground cursor-pointer"
        >
          <span className="flex items-center gap-3">
            <Mail className="h-4 w-4 shrink-0 text-accent" />
            <span>{siteConfig.email}</span>
          </span>
          {copiedKey === "email" ? (
            <Check className="h-3.5 w-3.5 text-brand-teal" />
          ) : (
            <Copy className="h-3.5 w-3.5 opacity-60" />
          )}
        </button>

        <div className="pt-3 pl-2">
          <SocialLinksBar variant="icons" />
        </div>
      </div>
    </div>
  );
}
