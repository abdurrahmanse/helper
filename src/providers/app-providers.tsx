"use client";

import * as React from "react";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/src/components/ui/tooltip";
import { ThemeProvider } from "@/src/providers/theme-provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <TooltipProvider delayDuration={180}>
        {children}
        <Toaster position="bottom-right" richColors closeButton />
      </TooltipProvider>
    </ThemeProvider>
  );
}
