"use client";

import * as React from "react";
import { AlertCircle, CheckCircle2, FileCheck2, XCircle } from "lucide-react";
import { getCopy } from "@/config/translations";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export function BeforeAfterCvShowcase() {
  const [mode, setMode] = React.useState<"after" | "before">("after");
  const { locale } = useLocale();
  const t = getCopy(locale).beforeAfter;

  return (
    <section className="bg-background py-20 sm:py-24">
      <Container className="space-y-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />

          <div className="inline-flex w-fit rounded-full border border-border bg-muted p-1">
            <button
              type="button"
              onClick={() => setMode("before")}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
                mode === "before"
                  ? "bg-destructive text-destructive-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t.beforeBtn}
            </button>
            <button
              type="button"
              onClick={() => setMode("after")}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
                mode === "after"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t.afterBtn}
            </button>
          </div>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          {/* Interactive Live CV Preview */}
          <div className="lg:col-span-7 rounded-3xl border border-border bg-card p-6 shadow-md sm:p-8">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2">
                <FileCheck2
                  className={cn(
                    "h-5 w-5",
                    mode === "after" ? "text-primary" : "text-destructive"
                  )}
                />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
                  {mode === "after"
                    ? "Dr_Rahman_Clinical_UK_NHS_2026.pdf"
                    : "Curriculum_Vitae_Final_Scan.jpg"}
                </span>
              </div>
              <Badge variant={mode === "after" ? "success" : "outline"}>
                {mode === "after" ? "ATS Parse: 96%" : "ATS Parse: 34%"}
              </Badge>
            </div>

            {mode === "before" ? (
              <div className="mt-5 space-y-4 font-sans text-xs text-muted-foreground">
                <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 space-y-1.5">
                  <p className="text-sm font-bold text-foreground">
                    CURRICULUM VITAE OF MD. R. RAHMAN
                  </p>
                  <p>
                    Father&apos;s Name: Md. Abdul Karim • Religion: Islam •
                    Marital Status: Married • Blood Group: O+ • Height: 5&apos;8&quot;
                  </p>
                  <p className="text-[11px] font-medium text-destructive">
                    ✗ Personal biodata fields violate UK/EU hiring compliance
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-muted/40 p-4 space-y-1.5">
                  <p className="font-bold text-foreground">CAREER OBJECTIVE</p>
                  <p>
                    To build a dynamic career in a challenging international
                    organization where I can utilize my skills and hard work.
                  </p>
                  <p className="text-[11px] font-medium text-destructive">
                    ✗ Generic objective with zero specialty, license, or exam keywords
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-muted/40 p-4 space-y-1.5">
                  <p className="font-bold text-foreground">WORK EXPERIENCE</p>
                  <p>• Worked in hospital medicine ward doing patient duties.</p>
                  <p>• Helped senior doctors with daily rounds.</p>
                  <p className="text-[11px] font-medium text-destructive">
                    ✗ No caseload metrics, procedures, audits, or exact dates
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-4 text-xs">
                <div className="rounded-xl border border-primary/25 bg-secondary/50 p-4 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-display text-base font-bold text-foreground">
                      Dr. Rafiqur Rahman, MBBS
                    </p>
                    <span className="font-mono text-[11px] font-semibold text-primary">
                      GMC Eligible • OET Grade B • PLAB 1 &amp; 2 Passed
                    </span>
                  </div>
                  <p className="text-muted-foreground">
                    Internal Medicine Registrar • linkedin.com/in/dr-r-rahman •
                    Available for Health &amp; Care Worker Sponsorship
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-card p-4 space-y-1.5">
                  <p className="font-bold uppercase tracking-wider text-primary">
                    Clinical Experience &amp; Measurable Impact
                  </p>
                  <p className="text-foreground">
                    • Managed 28–35 acute internal medicine inpatients daily in a
                    600-bed tertiary hospital (2022–Present).
                  </p>
                  <p className="text-foreground">
                    • Completed 2 clinical audits on sepsis-6 protocol compliance,
                    improving 1-hour antibiotic delivery from 64% to 91%.
                  </p>
                  <p className="text-foreground">
                    • Independent in ABG, lumbar puncture, central line
                    assistance &amp; multidisciplinary discharge planning.
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-card p-4 flex flex-wrap gap-2">
                  {[
                    "ALS Certified",
                    "Clinical Audit",
                    "Acute Medicine",
                    "NHS Trac Ready",
                    "BMDC Good Standing",
                  ].map((kw) => (
                    <Badge key={kw} variant="secondary" className="text-[11px]">
                      {kw}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Analysis Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-border bg-muted/40 p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                {t.diagnosticTitle}
              </p>
              <div className="flex items-end justify-between">
                <span className="font-display text-3xl font-extrabold text-foreground">
                  {mode === "after" ? "96 / 100" : "34 / 100"}
                </span>
                <span className="text-xs text-muted-foreground">
                  {t.atsLabel}
                </span>
              </div>
              <Progress value={mode === "after" ? 96 : 34} />
            </div>

            <ul className="space-y-3 text-xs leading-relaxed">
              {(mode === "after"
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
                  ]
              ).map((item) => (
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
              <span>{t.note}</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
