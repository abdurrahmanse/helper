"use client";

import { cn } from "@/lib/utils";

interface CvModeToggleProps {
  mode: "before" | "after";
  onChange: (mode: "before" | "after") => void;
  beforeLabel: string;
  afterLabel: string;
}

export function CvModeToggle({
  mode,
  onChange,
  beforeLabel,
  afterLabel,
}: CvModeToggleProps) {
  return (
    <div className="inline-flex w-fit rounded-full border border-border bg-muted p-1">
      <button
        type="button"
        onClick={() => onChange("before")}
        className={cn(
          "rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
          mode === "before"
            ? "bg-destructive text-destructive-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        {beforeLabel}
      </button>
      <button
        type="button"
        onClick={() => onChange("after")}
        className={cn(
          "rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer",
          mode === "after"
            ? "bg-primary text-primary-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        {afterLabel}
      </button>
    </div>
  );
}
