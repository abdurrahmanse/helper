"use client";

import * as React from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import {
  useCvGuideQuery,
  useResetCvStudioMutation,
  useSaveCvOrderMutation,
  useToggleCvRuleMutation,
} from "@/modules/cv-guide/hooks";
import { SortableSectionRow } from "@/modules/cv-guide/sortable-section-row";
import { AtsScoreCard } from "@/modules/cv-guide/ats-score-card";
import { useMounted } from "@/hooks";
import { useCvStudioStore } from "@/stores";
import { useLocale } from "@/providers/locale-provider";
import { Button } from "@/components/ui/button";

export function CvArchitectureStudio() {
  const mounted = useMounted();
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: cvConfig } = useCvGuideQuery();
  const defaultSections = cvConfig.sections;
  const rules = cvConfig.rules;
  const storedSections = useCvStudioStore((s) => s.sections);
  const storedRules = useCvStudioStore((s) => s.checkedRuleIds);
  const saveOrderMutation = useSaveCvOrderMutation();
  const toggleRuleMutation = useToggleCvRuleMutation();
  const resetStudioMutation = useResetCvStudioMutation();

  const sections = mounted ? storedSections : defaultSections;
  const checkedRules = mounted ? storedRules : ["single-col", "no-personal"];

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = sections.findIndex((i) => i.id === active.id);
      const newIndex = sections.findIndex((i) => i.id === over.id);
      saveOrderMutation.mutate(arrayMove(sections, oldIndex, newIndex));
    }
  };

  const atsScore = rules.reduce(
    (sum, rule) => (checkedRules.includes(rule.id) ? sum + rule.points : sum),
    0
  );

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="type-section text-foreground">
              {isBn
                ? "ড্র্যাগ-অ্যান্ড-ড্রপ সিভি অর্ডার"
                : "Drag-and-Drop CV Order"}
            </h2>
            <p className="type-body">
              {isBn
                ? "আন্তর্জাতিক স্ট্যান্ডার্ড অনুযায়ী সেকশনগুলো সাজান।"
                : "Reorder sections to match global recruiter expectations."}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            disabled={resetStudioMutation.isPending}
            onClick={() => resetStudioMutation.mutate()}
          >
            {isBn ? "রিসেট করুন" : "Reset Order"}
          </Button>
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={sections.map((s) => s.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-3">
              {sections.map((section, idx) => (
                <SortableSectionRow
                  key={section.id}
                  section={section}
                  index={idx}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>

      <div className="space-y-6 lg:col-span-5">
        <AtsScoreCard
          rules={rules}
          atsScore={atsScore}
          checkedRules={checkedRules}
          onToggleRule={(id) =>
            toggleRuleMutation.mutate({
              id,
              checked: !checkedRules.includes(id),
            })
          }
          isBn={isBn}
        />
      </div>
    </div>
  );
}
