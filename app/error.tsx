"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";
import { useLocale } from "@/providers/locale-provider";
import { ActionButton, Container, IconBox } from "@/components/shared";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { locale } = useLocale();
  const isBn = locale === "bn";

  return (
    <Container className="flex flex-col items-center py-28 text-center space-y-5">
      <IconBox variant="muted" size="lg">
        <AlertTriangle className="h-6 w-6 text-destructive" />
      </IconBox>
      <h2 className="font-display text-2xl font-bold sm:text-3xl">
        {isBn ? "কিছু একটা সমস্যা হয়েছে" : "Something went wrong"}
      </h2>
      <p className="max-w-md text-sm text-muted-foreground">
        {isBn
          ? "পেজটি লোড করার সময় একটি অপ্রত্যাশিত ত্রুটি হয়েছে।"
          : "An unexpected error occurred while loading this page."}
      </p>
      <ActionButton onClick={() => reset()} size="lg">
        <RefreshCw className="h-4 w-4" />
        {isBn ? "আবার চেষ্টা করুন" : "Try Again"}
      </ActionButton>
    </Container>
  );
}
