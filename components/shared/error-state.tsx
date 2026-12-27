"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/providers/locale-provider";
import type { ErrorStateProps } from "@/components/shared/types";

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  const { t } = useI18n();

  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-3xl bg-destructive/8 p-8 text-center">
      <AlertTriangle className="h-6 w-6 text-destructive" />
      <p className="text-sm font-semibold text-foreground">
        {message || t("status.dataError")}
      </p>
      {onRetry && (
        <Button
          size="sm"
          variant="outline"
          onClick={onRetry}
          className="gap-1.5 rounded-full"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          {t("common.tryAgain")}
        </Button>
      )}
    </div>
  );
}
