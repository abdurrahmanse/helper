import * as React from "react";
import { badgeVariants } from "@/components/ui/styles";
import type { BadgeProps } from "@/components/ui/types";
import { cn } from "@/lib/utils";

export { badgeVariants };
export type { BadgeProps };

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
