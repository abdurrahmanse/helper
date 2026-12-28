"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  useDocumentsQuery,
  useResetDocumentsMutation,
  useToggleDocumentMutation,
} from "@/modules/documents/hooks";
import { useDocumentChecklistStore } from "@/modules/documents/store";
import { DocumentChecklistRow } from "@/modules/documents/document-checklist-row";
import { DocumentProgressCard } from "@/modules/documents/document-progress-card";
import { QueryBoundary } from "@/components/shared/query-boundary";
import { CardGridSkeleton } from "@/components/skeletons";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMounted } from "@/hooks";
import { useI18n } from "@/providers/locale-provider";
import { useToolsUiCopyQuery } from "@/modules/marketing/hooks";
import { useDocumentsPageConfigQuery } from "@/modules/marketing/page-config-hooks";

export function DocumentChecklistTracker() {
  const mounted = useMounted();
  const { locale, isBn } = useI18n();
  const { data: uiCopy } = useToolsUiCopyQuery(locale);
  const { data: docConfig } = useDocumentsPageConfigQuery();
  const categoryTabs = docConfig.categoryTabs;
  const copy = uiCopy.documentTracker;
  const {
    data: checklist = [],
    isPending,
    isError,
    refetch,
  } = useDocumentsQuery();
  const completedIds = useDocumentChecklistStore((s) => s.completedIds);
  const toggleDocument = useToggleDocumentMutation();
  const resetDocuments = useResetDocumentsMutation();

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
      toast.success(copy.completeToast);
    }
    prevPercent.current = percentage;
  }, [percentage, copy.completeToast]);

  return (
    <div className="space-y-8">
      <DocumentProgressCard
        percentage={percentage}
        completedCount={completedCount}
        total={total}
        isBn={isBn}
        onReset={() => resetDocuments.mutate()}
      />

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
                fallback={
                  <CardGridSkeleton count={4} columns={2} withMedia={false} />
                }
              >
                <div className="grid gap-3 md:grid-cols-2">
                  {items.map((item) => {
                    const isChecked = activeIds.includes(item.id);
                    return (
                      <DocumentChecklistRow
                        key={item.id}
                        item={item}
                        checked={isChecked}
                        isBn={isBn}
                        onToggle={(id) =>
                          toggleDocument.mutate({ id, completed: !isChecked })
                        }
                      />
                    );
                  })}
                </div>
              </QueryBoundary>
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
