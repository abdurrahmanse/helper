"use client";

import * as React from "react";
import type { FadeInProps } from "@/components/motion/types";

export function FadeIn({ children, className }: FadeInProps) {
  return <div className={className}>{children}</div>;
}
