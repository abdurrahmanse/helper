"use client";

import * as React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import type { CvSectionBlock } from "@/modules/cv-guide/types";
import { Badge } from "@/components/ui/badge";

export const SortableSectionRow = React.memo(function SortableSectionRow({
  section,
  index,
}: {
  section: CvSectionBlock;
  index: number;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-start gap-3 rounded-xl bg-card p-4 transition-opacity ${
        isDragging ? "z-20 ring-2 ring-primary opacity-90" : ""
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
          <p className="text-[15px] font-semibold text-foreground">
            <span className="mr-2 font-mono text-xs text-primary">
              0{index + 1}
            </span>
            {section.title}
          </p>
          <Badge variant="secondary" className="text-[11px]">
            {section.tag}
          </Badge>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {section.guidance}
        </p>
      </div>
    </div>
  );
});
