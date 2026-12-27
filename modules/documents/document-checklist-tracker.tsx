"use client";

import * as React from "react";
import { Printer, RotateCcw, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useDocumentsQuery } from "@/modules/documents/hooks";
import { useDocumentChecklistStore } from "@/modules/documents/store";
import { DocumentChecklistRow } from "@/modules/documents/document-checklist-row";
import { QueryBoundary } from "@/components/shared/query-boundary";
import { CardGridSkeleton } from "@/components/skeletons";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { estimateTargetDeparture } from "@/lib/formatters";
import { useMounted } from "@/hooks";
import { useLocale } from "@/providers/locale-provider";
import { documentCategoryTabs as categoryTabs } from "@/data";

export function DocumentChecklistTracker() {
  const mounted = useMounted();
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const {
    data: checklist = [],
    isPending,
    isError,
    refetch,
  } = useDocumentsQuery();
  const { completedIds, toggleItem, resetAll } = useDocumentChecklistStore();

  const activeIds = mounted ? completedIds : ["epassport", "nid-birth"];
  const total = checklist.length || 1;
  const completedCount = activeIds.length;
  const percentage = Math.round((completedCount / total) * 100);

  const prevPercent = React.useRef(percentage);
  React.useEffect(() => {
    if (percentage === 100 && prevPercent.current < 100) {
      void import("canvas-confetti").then(({ default: confetti }) => {
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.65 } });
      });
      toast.success(
        isBn
          ? "১০০% ডকুমেন্ট প্রস্তুত! এখন সরাসরি আবেদন করতে পারবেন।"
          : "100% Document Packet Ready! You can now file applications."
      );
    }
    prevPercent.current = percentage;
  }, [percentage, isBn]);

  const estimatedMonths = percentage >= 80 ? 3 : percentage >= 50 ? 5 : 7;

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 text-xl">
              <Sparkles className="h-5 w-5 text-primary" />
              {isBn
                ? "আপনার ডকুমেন্ট প্রস্তুতির অগ্রগতি"
                : "Your Document Readiness"}
            </CardTitle>
            <CardDescription>
              {isBn ? "অটো-সেভড • আনুমানিক সময়:" : "Auto-saved • Est. ready:"}{" "}
              <span className="font-semibold text-foreground">
                {mounted ? estimateTargetDeparture(estimatedMonths) : "..."}
              </span>
            </CardDescription>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="font-mono text-2xl font-bold text-primary">
                {percentage}%
              </p>
              <p className="text-xs text-muted-foreground">
                {completedCount}/{total} {isBn ? "সম্পন্ন" : "done"}
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              className="no-print"
              onClick={() => window.print()}
            >
              <Printer className="h-3.5 w-3.5" />
              {isBn ? "প্রিন্ট / PDF" : "Print / PDF"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="no-print"
              onClick={() => {
                resetAll();
                toast.info(isBn ? "চেকলিস্ট রিসেট হয়েছে।" : "Checklist reset.");
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {isBn ? "রিসেট" : "Reset"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={percentage} />
        </CardContent>
      </Card>

      <Tabs defaultValue="all">
        <TabsList className="w-full justify-start sm:w-auto">
          {categoryTabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {isBn ? tab.labelBn : tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {categoryTabs.map((tab) => {
          const items =
            tab.value === "all"
              ? checklist
              : checklist.filter((i) => i.category === tab.value);

          return (
            <TabsContent key={tab.value} value={tab.value}>
              <QueryBoundary
                isLoading={isPending}
                isError={isError}
                onRetry={() => refetch()}
                fallback={<CardGridSkeleton count={4} columns={2} withMedia={false} />}
              >
                <div className="grid gap-3">
                  {items.map((item) => (
                    <DocumentChecklistRow
                      key={item.id}
                      item={item}
                      checked={activeIds.includes(item.id)}
                      isBn={isBn}
                      onToggle={toggleItem}
                    />
                  ))}
                </div>
              </QueryBoundary>
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
