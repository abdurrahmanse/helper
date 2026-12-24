"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/providers/locale-provider";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  const { locale } = useLocale();
  const isBn = locale === "bn";

  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-3xl bg-destructive/8 p-8 text-center">
      <AlertTriangle className="h-6 w-6 text-destructive" />
      <p className="text-sm font-semibold text-foreground">
        {message ||
          (isBn
            ? "ডেটা লোড করতে সমস্যা হয়েছে।"
            : "Unable to load data right now.")}
      </p>
      {onRetry && (
        <Button
          size="sm"
          variant="outline"
          onClick={onRetry}
          className="gap-1.5 rounded-full"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          {isBn ? "আবার চেষ্টা করুন" : "Try Again"}
        </Button>
      )}
    </div>
  );
}
