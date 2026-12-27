"use client";

import * as React from "react";
import { Globe2, Mail, Phone } from "lucide-react";
import { toast } from "sonner";
import { FounderAvatarBadge } from "@/components/atoms";
import { siteConfig } from "@/config/site";
import { useCopyToClipboard } from "@/hooks";
import { BdFlagBackdrop, BdFlagIcon } from "@/components/shared/bd-flag-backdrop";
import { SocialLinksBar } from "@/components/shared/social-links-bar";
import { ContactCopyRow } from "@/modules/marketing/contact/contact-copy-row";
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
    <div className="relative flex flex-col justify-between overflow-hidden bg-secondary/50 p-5 text-foreground xs:p-6 sm:p-10 lg:col-span-5 lg:p-12">
      <BdFlagBackdrop variant="card" pattern="sunburst" />
      <div className="relative z-10 space-y-4">
        <FounderAvatarBadge
          name={isBn ? "আবদুর রহমান" : "Abdur Rahman"}
          subtitle={
            isBn
              ? "বাংলাদেশি ম্যানপাওয়ার গাইডেন্স ডেস্ক"
              : "Bangladesh Manpower Desk"
          }
          avatarSize="md"
          leadingSubtitleIcon={<BdFlagIcon className="h-3 w-4" />}
        />
        <h2 className="type-section text-foreground">
          {isBn ? "সরাসরি যোগাযোগ করুন।" : "Let's Map Your Next Move."}
        </h2>
        <p className="type-body">
          {isBn
            ? "সিভি, পাসপোর্ট, ডকুমেন্টেশন বা বিদেশি চাকরিতে আবেদন নিয়ে প্রশ্ন পাঠান।"
            : "Reach out for CV, document processing, or direct global job guidance."}
        </p>
      </div>

      <div className="relative z-10 mt-8 space-y-2.5 pt-6 text-sm text-muted-foreground">
        <p className="flex items-center gap-3 px-2.5 py-1">
          <Globe2 className="h-4 w-4 shrink-0 text-brand-teal" />
          <span>{isBn ? "গ্লোবাল অনলাইন গাইডেন্স ডেস্ক" : siteConfig.address}</span>
        </p>

        <ContactCopyRow
          icon={
            <Phone className="h-4 w-4 shrink-0 text-[#15803d] dark:text-[#4ade80]" />
          }
          label={siteConfig.phone}
          copied={copiedKey === "phone"}
          onCopy={() => handleCopy("phone", `+${siteConfig.whatsappNumber}`)}
        />

        <ContactCopyRow
          icon={<Mail className="h-4 w-4 shrink-0 text-accent" />}
          label={siteConfig.email}
          copied={copiedKey === "email"}
          onCopy={() => handleCopy("email", siteConfig.email)}
        />

        <div className="pt-3 pl-2">
          <SocialLinksBar variant="icons" />
        </div>
      </div>
    </div>
  );
}
