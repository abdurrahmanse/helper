"use client";

import * as React from "react";
import { HelpCircle, RotateCcw, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { documentChecklistData } from "@/modules/documents/data";
import { useDocumentChecklistStore } from "@/modules/documents/store";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { estimateTargetDeparture } from "@/lib/formatters";
import { useMounted } from "@/hooks";
import { useLocale } from "@/providers/locale-provider";
import { cn } from "@/lib/utils";

const categoryTabs = [
  { value: "all", label: "All Documents", labelBn: "সব ডকুমেন্ট" },
  { value: "identity", label: "Identity & PCC", labelBn: "পাসপোর্ট ও PCC" },
  { value: "education", label: "Education & Work", labelBn: "শিক্ষা ও অভিজ্ঞতা" },
  { value: "licensing", label: "Licensing & Exams", labelBn: "লাইসেন্স ও পরীক্ষা" },
  { value: "attestation", label: "Attestation & Medical", labelBn: "সত্যায়ন ও মেডিকেল" },
] as const;

export function DocumentChecklistTracker() {
  const mounted = useMounted();
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { completedIds, toggleItem, resetAll } = useDocumentChecklistStore();

  const activeIds = mounted ? completedIds : ["epassport", "nid-birth"];
  const total = documentChecklistData.length;
  const completedCount = activeIds.length;
  const percentage = Math.round((completedCount / total) * 100);

  const prevPercent = React.useRef(percentage);
  React.useEffect(() => {
    if (percentage === 100 && prevPercent.current < 100) {
      void import("canvas-confetti").then(({ default: confetti }) => {
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.65 } });
      });
      toast.success("100% Document Packet Ready! You can now file applications.");
    }
    prevPercent.current = percentage;
  }, [percentage]);

  const estimatedMonths = percentage >= 80 ? 3 : percentage >= 50 ? 5 : 7;

  return (
    <div className="space-y-8">
      <Card className="border-primary/25 bg-card">
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2 text-xl">
              <Sparkles className="h-5 w-5 text-primary" />
              {isBn
                ? "আপনার ডকুমেন্ট প্রস্তুতির অগ্রগতি"
                : "Your Overseas Document Readiness"}
            </CardTitle>
            <CardDescription>
              {isBn
                ? "আপনার অগ্রগতি অটোমেটিক সেভ থাকে। আনুমানিক প্রস্তুতি:"
                : "Progress saves automatically. Target readiness window:"}{" "}
              <span className="font-semibold text-foreground">
                {mounted ? estimateTargetDeparture(estimatedMonths) : "..."}
              </span>
            </CardDescription>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="font-mono text-2xl font-bold text-primary">
                {percentage}%
              </p>
              <p className="text-xs text-muted-foreground">
                {completedCount}/{total} {isBn ? "সম্পন্ন" : "verified"}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                resetAll();
                toast.info(isBn ? "চেকলিস্ট রিসেট হয়েছে।" : "Checklist reset.");
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {isBn ? "রিসেট" : "Reset"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={percentage} />
        </CardContent>
      </Card>

      <Tabs defaultValue="all">
        <TabsList className="w-full justify-start sm:w-auto">
          {categoryTabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {isBn ? tab.labelBn : tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {categoryTabs.map((tab) => {
          const items =
            tab.value === "all"
              ? documentChecklistData
              : documentChecklistData.filter((i) => i.category === tab.value);

          return (
            <TabsContent key={tab.value} value={tab.value}>
              <div className="grid gap-3">
                {items.map((item) => {
                  const checked = activeIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className={cn(
                        "flex items-start justify-between gap-3 rounded-xl bg-card p-4 transition-colors",
                        checked && "bg-secondary/45"
                      )}
                    >
                      <label className="flex flex-1 cursor-pointer items-start gap-3">
                        <Checkbox
                          checked={checked}
                          onCheckedChange={() => toggleItem(item.id)}
                          className="mt-0.5"
                        />
                        <div className="space-y-1">
                          <p
                            className={cn(
                              "text-sm font-medium text-foreground",
                              checked && "line-through text-muted-foreground"
                            )}
                          >
                            {item.title}
                          </p>
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="outline" className="text-[11px] font-normal">
                              {item.requiredFor}
                            </Badge>
                          </div>
                        </div>
                      </label>

                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={`Tip for ${item.title}`}
                          >
                            <HelpCircle className="h-4 w-4 text-muted-foreground" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent align="end" className="text-xs leading-relaxed">
                          <p className="mb-1 font-semibold text-foreground">
                            {isBn ? "HELPER গাইডেন্স" : "HELPER Guidance"}
                          </p>
                          <p className="text-muted-foreground">{item.tip}</p>
                        </PopoverContent>
                      </Popover>
                    </div>
                  );
                })}
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
