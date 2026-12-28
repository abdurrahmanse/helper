import * as React from "react";
import { Container } from "@/components/shared/container";
import { sectionVariants } from "@/components/shared/styles";
import type { SectionProps } from "@/components/shared/types";
import { cn } from "@/lib/utils";

export { sectionVariants };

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
      className={cn("cv-auto", sectionVariants({ tone, spacing }), className)}
      {...props}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
