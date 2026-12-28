"use client";

import * as React from "react";
import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/providers/theme-provider";
import { LocaleProvider } from "@/providers/locale-provider";
import { QueryProvider } from "@/providers/query-provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <ThemeProvider>
        <LocaleProvider>
          <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">
              <TooltipProvider delayDuration={180}>
                {children}
                <Toaster position="bottom-right" richColors closeButton />
              </TooltipProvider>
            </MotionConfig>
          </LazyMotion>
        </LocaleProvider>
      </ThemeProvider>
    </QueryProvider>
  );
}
