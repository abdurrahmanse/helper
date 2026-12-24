"use client";

import { HelpCircle } from "lucide-react";
import type { DocumentChecklistItem } from "@/modules/documents/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface DocumentChecklistRowProps {
  item: DocumentChecklistItem;
  checked: boolean;
  isBn: boolean;
  onToggle: (id: string) => void;
}

export function DocumentChecklistRow({
  item,
  checked,
  isBn,
  onToggle,
}: DocumentChecklistRowProps) {
  return (
    <div
      className={cn(
        "flex items-start justify-between gap-3 rounded-2xl bg-card p-4 transition-colors",
        checked && "bg-secondary/45"
      )}
    >
      <label className="flex flex-1 cursor-pointer items-start gap-3">
        <Checkbox
          checked={checked}
          onCheckedChange={() => onToggle(item.id)}
          className="mt-0.5"
        />
        <div className="space-y-1">
          <p
            className={cn(
              "text-sm font-medium text-foreground",
              checked && "line-through text-muted-foreground"
            )}
          >
            {item.title}
          </p>
          <Badge variant="secondary" className="text-[11px] font-normal">
            {item.requiredFor}
          </Badge>
        </div>
      </label>

      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Tip for ${item.title}`}
          >
            <HelpCircle className="h-4 w-4 text-muted-foreground" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="text-xs leading-relaxed">
          <p className="mb-1 font-semibold text-foreground">
            {isBn ? "HELPER গাইডেন্স" : "HELPER Guidance"}
          </p>
          <p className="text-muted-foreground">{item.tip}</p>
        </PopoverContent>
      </Popover>
    </div>
  );
}
