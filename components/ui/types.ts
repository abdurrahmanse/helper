import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import type { badgeVariants, buttonVariants } from "@/components/ui/styles";

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export interface ButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}
