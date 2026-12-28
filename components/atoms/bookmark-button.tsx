"use client";

import { Bookmark } from "lucide-react";
import type { BookmarkButtonProps } from "@/components/atoms/types";
import { cn } from "@/lib/utils";

export function BookmarkButton({
  saved,
  isPending = false,
  label,
  onToggle,
  className,
}: BookmarkButtonProps) {
  return (
    <button
      type="button"
      disabled={isPending}
      aria-label={label}
      aria-pressed={saved}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer disabled:opacity-60 sm:h-8 sm:w-8",
        saved
          ? "bg-accent text-accent-foreground"
          : "bg-black/55 text-white/90 hover:bg-black/75",
        className
      )}
    >
      <Bookmark className={cn("h-3.5 w-3.5", saved && "fill-current")} />
    </button>
  );
}
