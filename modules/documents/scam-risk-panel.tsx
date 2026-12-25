"use client";

import {
  AlertTriangle,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { ActionButton } from "@/components/shared";

export function ScamRiskPanel({
  count,
  waHref,
  isBn,
}: {
  count: number;
  waHref: string;
  isBn: boolean;
}) {
  const isHighRisk = count >= 2;
  const isCaution = count === 1;

  return (
    <div className="flex h-full flex-col justify-between gap-5 rounded-3xl bg-card p-6">
      <div className="space-y-3">
        <span
          className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
            isHighRisk
              ? "bg-accent text-white"
              : isCaution
                ? "bg-brand-gold text-white"
                : "bg-primary text-primary-foreground"
          }`}
        >
          {isHighRisk ? (
            <ShieldAlert className="h-6 w-6" />
          ) : isCaution ? (
            <AlertTriangle className="h-6 w-6" />
          ) : (
            <ShieldCheck className="h-6 w-6" />
          )}
        </span>

        <h3 className="type-card text-foreground">
          {isHighRisk
            ? isBn
              ? "উচ্চ ঝুঁকি — কোনো টাকা দেবেন না!"
              : "High Scam Risk — Do Not Pay!"
            : isCaution
              ? isBn
                ? "সতর্ক থাকুন — আগে যাচাই করুন"
                : "Caution — Verify Before Acting"
              : isBn
                ? "কোনো রেড-ফ্ল্যাগ নির্বাচিত নয়"
                : "No Red Flags Selected"}
        </h3>

        <p className="type-body">
          {isHighRisk
            ? isBn
              ? "এটি ভুয়া অফার বা দালাল ফাঁদ হওয়ার প্রবল সম্ভাবনা আছে। অফিশিয়াল পোর্টালে সরাসরি যাচাই করুন।"
              : "Strong signs of a fake offer or broker scam. Verify directly on the employer's official portal."
            : isCaution
              ? isBn
                ? "একটি সতর্কতা পাওয়া গেছে। কোনো টাকা বা পাসপোর্ট দেওয়ার আগে অফিশিয়াল সোর্স চেক করুন।"
                : "One warning sign detected. Always verify directly before sharing money or your passport."
              : isBn
                ? "বৈধ বিদেশি চাকরি কখনোই ইন্টারভিউয়ের জন্য অগ্রিম টাকা চায় না।"
                : "Genuine overseas employers never charge upfront fees for job interviews."}
        </p>
      </div>

      <ActionButton
        href={waHref}
        external
        variant={isHighRisk ? "accent" : "default"}
        size="lg"
        className="w-full"
      >
        <MessageCircle className="h-4 w-4" />
        {isBn ? "হোয়াটসঅ্যাপে যাচাই পরামর্শ নিন" : "Ask on WhatsApp"}
      </ActionButton>
    </div>
  );
}
