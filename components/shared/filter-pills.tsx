"use client";

import { Button } from "@/components/ui/button";
import type { FilterOption, FilterPillsProps } from "@/components/shared/types";

export type { FilterOption };

export function FilterPills<T extends string>({
  options,
  value,
  onChange,
}: FilterPillsProps<T>) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <Button
          key={opt.value}
          type="button"
          size="sm"
          variant={value === opt.value ? "default" : "outline"}
          onClick={() => onChange(opt.value)}
          className="rounded-full px-4"
        >
          {opt.label}
        </Button>
      ))}
    </div>
  );
}
