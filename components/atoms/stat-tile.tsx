import type { StatTileProps } from "@/components/atoms/types";
import { cn } from "@/lib/utils";

export function StatTile({
  value,
  label,
  icon,
  iconClassName,
  valueClassName = "text-primary",
  className,
}: StatTileProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-2xl bg-card p-3.5 transition-transform duration-200 hover:-translate-y-0.5",
        className
      )}
    >
      {icon && (
        <span
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-xl",
            iconClassName
          )}
        >
          {icon}
        </span>
      )}
      <div>
        <p className={cn("font-display text-xl font-extrabold", valueClassName)}>
          {value}
        </p>
        <p className="text-[11px] leading-tight text-muted-foreground">
          {label}
        </p>
      </div>
    </div>
  );
}
