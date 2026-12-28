"use client";

import { ArrowUp } from "lucide-react";
import { useScrollPast } from "@/hooks";

export function BackToTop() {
  const visible = useScrollPast(420);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll back to top"
      className="no-print fixed bottom-26 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-card text-foreground ring-1 ring-border transition-transform duration-200 hover:-translate-y-0.5 hover:text-accent sm:bottom-28 sm:right-5 sm:h-10 sm:w-10 cursor-pointer"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
