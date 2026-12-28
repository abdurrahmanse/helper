"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { ThemeProvider } from "@/providers/theme-provider";
import { LocaleProvider } from "@/providers/locale-provider";
import { QueryProvider } from "@/providers/query-provider";
import { useMounted } from "@/hooks";

const Toaster = dynamic(
  () => import("sonner").then((mod) => mod.Toaster),
  { ssr: false }
);

function DeferredToaster() {
  const mounted = useMounted();
  if (!mounted) return null;
  return <Toaster position="bottom-right" richColors closeButton />;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <ThemeProvider>
        <LocaleProvider>
          {children}
          <DeferredToaster />
        </LocaleProvider>
      </ThemeProvider>
    </QueryProvider>
  );
}
