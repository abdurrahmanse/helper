import * as React from "react";
import { iconBoxVariants } from "@/components/shared/styles";
import type { IconBoxProps } from "@/components/shared/types";
import { cn } from "@/lib/utils";

export { iconBoxVariants };

export function IconBox({
  variant,
  size,
  className,
  children,
  ...props
}: IconBoxProps) {
  return (
    <span
      className={cn(iconBoxVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </span>
  );
}
