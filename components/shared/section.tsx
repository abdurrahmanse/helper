import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";

const sectionVariants = cva("relative", {
  variants: {
    tone: {
      default: "bg-transparent",
      muted: "border-y border-border bg-muted/50",
      card: "border-y border-border bg-card/90",
      subtle: "border-t border-border bg-muted/40",
    },
    spacing: {
      sm: "py-12 sm:py-16",
      md: "py-16 sm:py-20",
      lg: "py-20 sm:py-24",
    },
  },
  defaultVariants: {
    tone: "default",
    spacing: "lg",
  },
});

interface SectionProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {
  containerClassName?: string;
}

export function Section({
  tone,
  spacing,
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(sectionVariants({ tone, spacing }), className)}
      {...props}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
