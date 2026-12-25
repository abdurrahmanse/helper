import { CheckCircle2, XCircle } from "lucide-react";
import { BdFlagBackdrop } from "@/components/shared/bd-flag-backdrop";
import type { ChecklistCardProps } from "@/components/cards/types";
import { cn } from "@/lib/utils";

/**
 * Reusable Do / Never-Do and Legal vs Broker comparison list card.
 */
export function ChecklistCard({
  title,
  items,
  variant,
  leadingIcon,
  backdropPattern,
  className,
}: ChecklistCardProps) {
  const isPositive = variant === "positive";
  const ItemIcon = isPositive ? CheckCircle2 : XCircle;

  return (
    <div
      className={cn(
        "relative space-y-4 overflow-hidden rounded-3xl p-6 sm:p-8",
        isPositive ? "bg-secondary/65" : "bg-card",
        className
      )}
    >
      {backdropPattern && (
        <BdFlagBackdrop variant="card" pattern={backdropPattern} />
      )}
      <div className="relative z-10 flex items-center gap-2">
        {leadingIcon}
        <h3 className="type-card text-foreground">{title}</h3>
      </div>
      <ul className="relative z-10 space-y-2.5">
        {items.map((item) => (
          <li
            key={item}
            className={cn(
              "flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium text-foreground",
              isPositive ? "bg-card/90" : "bg-muted/55"
            )}
          >
            <ItemIcon
              className={cn(
                "h-4 w-4 shrink-0",
                isPositive ? "text-primary" : "text-accent"
              )}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
