"use client";

import { AlertCircle, CheckCircle2, XCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import type { Locale } from "@/providers/locale-provider";

interface CvDiagnosticPanelProps {
  mode: "before" | "after";
  locale: Locale;
  title: string;
  atsLabel: string;
  note: string;
}

export function CvDiagnosticPanel({
  mode,
  locale,
  title,
  atsLabel,
  note,
}: CvDiagnosticPanelProps) {
  const bullets =
    mode === "after"
      ? locale === "bn"
        ? [
            "শুরুতেই লাইসেন্স, পরীক্ষার স্কোর ও স্পনসরশিপ তথ্য।",
            "সিঙ্গেল-কলাম PDF—ATS সিস্টেমে ১০০% রিড হয়।",
            "সংখ্যাভিত্তিক কাজের অভিজ্ঞতা ও অর্জন।",
          ]
        : [
            "Leads with licenses, exam scores & visa status.",
            "Clean single-column PDF—100% ATS readable.",
            "Quantified clinical & technical achievements.",
          ]
      : locale === "bn"
      ? [
          "স্ক্যান ছবি বা টেবিল ATS-এ রিড হয় না।",
          "ধর্ম, পিতার নাম বা অপ্রয়োজনীয় বায়োডাটা তথ্য।",
          "কাজের কোনো সংখ্যাভিত্তিক ফলাফল নেই।",
        ]
      : [
          "Scanned image or tables fail ATS parsers.",
          "Irrelevant personal biodata fields.",
          "Vague duties with no measurable metrics.",
        ];

  return (
    <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-border bg-muted/40 p-6 sm:p-8 space-y-6">
      <div className="space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-primary">
          {title}
        </p>
        <div className="flex items-end justify-between">
          <span className="font-display text-3xl font-extrabold text-foreground">
            {mode === "after" ? "96 / 100" : "34 / 100"}
          </span>
          <span className="text-xs text-muted-foreground">{atsLabel}</span>
        </div>
        <Progress value={mode === "after" ? 96 : 34} />
      </div>

      <ul className="space-y-3 text-xs leading-relaxed">
        {bullets.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            {mode === "after" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
            )}
            <span className="text-foreground/90">{item}</span>
          </li>
        ))}
      </ul>

      <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-card p-4 text-xs text-muted-foreground">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
        <span>{note}</span>
      </div>
    </div>
  );
}
