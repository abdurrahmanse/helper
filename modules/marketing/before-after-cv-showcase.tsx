"use client";

import * as React from "react";
import { FileCheck2 } from "lucide-react";
import { getCopy } from "@/config/translations";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { CvModeToggle } from "@/modules/marketing/cv-mode-toggle";
import {
  CvAfterPreview,
  CvBeforePreview,
} from "@/modules/marketing/cv-preview-sheets";
import { CvDiagnosticPanel } from "@/modules/marketing/cv-diagnostic-panel";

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
          <CvModeToggle
            mode={mode}
            onChange={setMode}
            beforeLabel={t.beforeBtn}
            afterLabel={t.afterBtn}
          />
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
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
                {mode === "after" ? "ATS: 96%" : "ATS: 34%"}
              </Badge>
            </div>
            {mode === "before" ? <CvBeforePreview /> : <CvAfterPreview />}
          </div>

          <CvDiagnosticPanel
            mode={mode}
            locale={locale}
            title={t.diagnosticTitle}
            atsLabel={t.atsLabel}
            note={t.note}
          />
        </div>
      </Container>
    </section>
  );
}
