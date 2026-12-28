import { ArrowUpRight } from "lucide-react";
import type { ArrowCircleBadgeProps } from "@/components/atoms/types";
import { cn } from "@/lib/utils";

export function ArrowCircleBadge({
  size = "md",
  className,
}: ArrowCircleBadgeProps) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-white text-[#0D1117] transition-transform duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white",
        size === "sm" ? "h-9 w-9" : "h-10 w-10",
        className
      )}
    >
      <ArrowUpRight className="h-4 w-4" />
    </span>
  );
}
