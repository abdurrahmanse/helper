"use client";

import * as React from "react";
import {
  AlertTriangle,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { useScamChecksQuery } from "@/modules/documents/hooks";
import { useLocale } from "@/providers/locale-provider";
import { buildWhatsAppUrl } from "@/lib/links";
import { ActionButton, SectionHeader } from "@/components/shared";
import { Checkbox } from "@/components/ui/checkbox";

export function ScamRedFlagChecker() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: flags = [] } = useScamChecksQuery();
  const [selected, setSelected] = React.useState<string[]>([]);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const count = selected.length;
  const isHighRisk = count >= 2;
  const isCaution = count === 1;

  const waHref = buildWhatsAppUrl(
    `Hello HELPER, I want to verify a foreign job offer (${count} red flags noticed).`
  );

  return (
    <section className="space-y-6 pt-6">
      <SectionHeader
        eyebrow={isBn ? "প্রতারণা যাচাই" : "Scam Check"}
        title={
          isBn
            ? "অফার লেটার ও দালাল সতর্কতা চেকার"
            : "Offer-Letter Red-Flag Checker"
        }
        description={
          isBn
            ? "আপনার প্রাপ্ত অফারে নিচের কোনো লক্ষণ থাকলে টিক দিন।"
            : "Check any warning sign present in your job offer."
        }
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          {flags.map((flag) => {
            const checked = selected.includes(flag.id);
            return (
              <label
                key={flag.id}
                className={`flex cursor-pointer items-start gap-3 rounded-2xl p-4 transition-colors ${
                  checked ? "bg-accent/12" : "bg-card hover:bg-muted/60"
                }`}
              >
                <Checkbox
                  checked={checked}
                  onCheckedChange={() => toggle(flag.id)}
                  className="mt-0.5"
                />
                <span className="text-sm font-medium text-foreground">
                  {isBn ? flag.labelBn : flag.label}
                </span>
              </label>
            );
          })}
        </div>

        <div className="lg:col-span-5">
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
        </div>
      </div>
    </section>
  );
}
