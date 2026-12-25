import { backdropVariantClasses } from "@/components/shared/styles";
import type { BdFlagBackdropProps, BdPattern } from "@/components/shared/types";
import { BdPatternFlag } from "@/components/shared/bd-patterns/bd-pattern-flag";
import { BdPatternRivers } from "@/components/shared/bd-patterns/bd-pattern-rivers";
import { BdPatternSunburst } from "@/components/shared/bd-patterns/bd-pattern-sunburst";
import { BdPatternHorizon } from "@/components/shared/bd-patterns/bd-pattern-horizon";
import { BdFlagIcon } from "@/components/shared/bd-patterns/bd-flag-icon";
import { cn } from "@/lib/utils";

export type { BdPattern };
export { BdFlagIcon };

export function BdFlagBackdrop({
  variant = "hero",
  pattern = "flag",
  className,
}: BdFlagBackdropProps) {
  const baseClass = cn(
    "pointer-events-none h-full w-full select-none",
    backdropVariantClasses[variant],
    className
  );

  switch (pattern) {
    case "rivers":
      return <BdPatternRivers className={baseClass} />;
    case "sunburst":
      return <BdPatternSunburst className={baseClass} />;
    case "horizon":
      return <BdPatternHorizon className={baseClass} />;
    default:
      return <BdPatternFlag className={baseClass} />;
  }
}
