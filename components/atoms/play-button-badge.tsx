import { Play } from "lucide-react";
import type { PlayButtonBadgeProps } from "@/components/atoms/types";
import { cn } from "@/lib/utils";

export function PlayButtonBadge({
  size = "md",
  className,
}: PlayButtonBadgeProps) {
  const isLg = size === "lg";

  return (
    <span
      className={cn(
        "flex items-center justify-center rounded-full bg-white text-[#0D1117] transition-transform duration-300 group-hover:scale-110",
        isLg ? "h-16 w-16" : "h-13 w-13 sm:h-15 sm:w-15",
        className
      )}
    >
      <Play
        className={cn(
          "fill-current",
          isLg ? "ml-1 h-7 w-7" : "ml-0.5 h-5 w-5 sm:h-6 sm:w-6"
        )}
      />
    </span>
  );
}
