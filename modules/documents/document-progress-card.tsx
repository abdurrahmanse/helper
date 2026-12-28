"use client";

import { Printer, RotateCcw, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useToolsUiCopyQuery } from "@/modules/marketing/hooks";
import { useI18n } from "@/providers/locale-provider";
import { estimateTargetDeparture } from "@/lib/formatters";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function DocumentProgressCard({
  percentage,
  completedCount,
  total,
  onReset,
}: {
  percentage: number;
  completedCount: number;
  total: number;
  isBn?: boolean;
  onReset: () => void;
}) {
  const { locale } = useI18n();
  const { data: uiCopy } = useToolsUiCopyQuery(locale);
  const copy = uiCopy.documentTracker;

  return (
    <Card className="bg-secondary/35">
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Sparkles className="h-5 w-5 text-accent" />
            {copy.title}
          </CardTitle>
          <CardDescription>
            {copy.subtitlePrefix}
            <span className="font-mono font-semibold text-foreground">
              {estimateTargetDeparture(percentage >= 80 ? 3 : 6)}
            </span>
          </CardDescription>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <div className="text-right">
            <p className="font-mono text-2xl font-bold text-primary">
              {percentage}%
            </p>
            <p className="text-xs text-muted-foreground">
              {completedCount}/{total} {copy.doneLabel}
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            className="no-print"
            onClick={() => window.print()}
          >
            <Printer className="h-3.5 w-3.5" />
            {copy.printLabel}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="no-print"
            onClick={() => {
              onReset();
              toast.info(copy.resetToast);
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {copy.resetLabel}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Progress value={percentage} />
      </CardContent>
    </Card>
  );
}
