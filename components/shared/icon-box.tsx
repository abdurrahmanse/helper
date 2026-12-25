import * as React from "react";
import { cva } from "class-variance-authority";
import type { IconBoxProps } from "@/components/shared/types";
import { cn } from "@/lib/utils";

export const iconBoxVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-xl transition-colors",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-primary",
        accent: "bg-accent/12 text-accent",
        teal: "bg-teal-soft text-teal",
        muted: "bg-muted text-muted-foreground",
      },
      size: {
        sm: "h-8 w-8",
        md: "h-10 w-10",
        lg: "h-12 w-12 rounded-2xl",
      },
    },
    defaultVariants: {
      variant: "secondary",
      size: "md",
    },
  }
);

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
