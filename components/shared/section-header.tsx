import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { SectionHeaderProps } from "@/components/shared/types";
import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-2xl space-y-3",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <Badge
          variant="teal"
          className="inline-flex items-center gap-1.5 uppercase tracking-wider text-[11px]"
        >
          <Sparkles className="h-3 w-3 text-accent" />
          {eyebrow}
        </Badge>
      )}
      <h2 className="type-section text-foreground">
        {title}
      </h2>
      {description && (
        <p className="type-lead">
          {description}
        </p>
      )}
    </div>
  );
}
