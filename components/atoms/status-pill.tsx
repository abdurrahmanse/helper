import {
  statusPillSizeClasses,
  statusPillToneClasses,
} from "@/components/atoms/styles";
import type { StatusPillProps } from "@/components/atoms/types";
import { cn } from "@/lib/utils";

export function StatusPill({
  icon,
  children,
  tone = "teal",
  size = "sm",
  className,
}: StatusPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-bold",
        statusPillToneClasses[tone],
        statusPillSizeClasses[size],
        className
      )}
    >
      {icon}
      {children}
    </span>
  );
}
