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
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, CheckCircle2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { atsRuleItems, defaultCvSections } from "@/modules/cv-guide/data";
import type { CvSectionBlock } from "@/modules/cv-guide/types";
import { useMounted } from "@/hooks";
import { useCvStudioStore } from "@/stores";
import { useLocale } from "@/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function SortableSectionRow({
  section,
  index,
}: {
  section: CvSectionBlock;
  index: number;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-xs transition-shadow ${
        isDragging ? "z-20 border-primary shadow-lg opacity-90" : ""
      }`}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        className="mt-0.5 cursor-grab rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-foreground active:cursor-grabbing"
        aria-label={`Drag ${section.title}`}
      >
        <GripVertical className="h-4 w-4" />
      </button>

      <div className="flex-1 space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-foreground">
            <span className="mr-2 font-mono text-xs text-primary">
              0{index + 1}
            </span>
            {section.title}
          </p>
          <Badge variant="secondary" className="text-[11px]">
            {section.tag}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {section.guidance}
        </p>
      </div>
    </div>
  );
}

export function CvArchitectureStudio() {
  const mounted = useMounted();
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const storedSections = useCvStudioStore((s) => s.sections);
  const storedRules = useCvStudioStore((s) => s.checkedRuleIds);
  const setSections = useCvStudioStore((s) => s.setSections);
  const toggleRule = useCvStudioStore((s) => s.toggleRule);
  const resetOrder = useCvStudioStore((s) => s.resetOrder);

  const sections = mounted ? storedSections : defaultCvSections;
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
      setSections(arrayMove(sections, oldIndex, newIndex));
    }
  };

  const atsScore = atsRuleItems.reduce(
    (sum, rule) => (checkedRules.includes(rule.id) ? sum + rule.points : sum),
    0
  );

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">
              {isBn
                ? "ড্র্যাগ-অ্যান্ড-ড্রপ সিভি সেকশন অর্ডার"
                : "Drag-and-Drop CV Section Order"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {isBn
                ? "ইউকে, ইউরোপ বা গালফ স্ট্যান্ডার্ড অনুযায়ী সেকশনগুলো সাজান।"
                : "Reorder sections to match NHS, Europass, or Gulf recruiter expectations."}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              resetOrder();
              toast.info(
                isBn
                  ? "স্ট্যান্ডার্ড সিভি অর্ডার রিসেট হয়েছে।"
                  : "Restored recommended international CV order."
              );
            }}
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

      <div className="lg:col-span-5 space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Sparkles className="h-4 w-4 text-accent" />
                {isBn ? "ATS প্রস্তুতি স্কোর" : "ATS Readiness Score"}
              </CardTitle>
              <span className="font-mono text-2xl font-bold text-primary">
                {atsScore}/100
              </span>
            </div>
            <CardDescription>
              {isBn
                ? "আপনার সিভিতে যে আন্তর্জাতিক মানগুলো পূরণ হয়েছে সেগুলো টিক দিন।"
                : "Check off the international standards your current CV already meets."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <Progress value={atsScore} />
            <div className="space-y-3">
              {atsRuleItems.map((rule) => {
                const checked = checkedRules.includes(rule.id);
                return (
                  <label
                    key={rule.id}
                    className="flex cursor-pointer items-start gap-3 rounded-lg border border-border/80 p-3 text-sm hover:bg-secondary/40"
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() => toggleRule(rule.id)}
                      className="mt-0.5"
                    />
                    <span className="flex-1 text-xs leading-relaxed text-foreground">
                      {rule.label}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      +{rule.points}
                    </span>
                  </label>
                );
              })}
            </div>
            <div className="rounded-xl bg-secondary/50 p-3.5 text-xs text-muted-foreground flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                Need our Dhaka specialists to rewrite your CV from scratch? Book the{" "}
                <strong className="text-foreground">Career Launchpad</strong> package.
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
