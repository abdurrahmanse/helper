"use client";

import { CheckCircle2, Sparkles } from "lucide-react";
import type { AtsRuleItem } from "@/modules/cv-guide/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface AtsScoreCardProps {
  rules: AtsRuleItem[];
  atsScore: number;
  checkedRules: string[];
  onToggleRule: (id: string) => void;
  isBn: boolean;
}

export function AtsScoreCard({
  rules,
  atsScore,
  checkedRules,
  onToggleRule,
  isBn,
}: AtsScoreCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Sparkles className="h-4 w-4 text-accent" />
            {isBn ? "ATS প্রস্তুতি স্কোর" : "ATS Readiness Score"}
          </CardTitle>
          <span className="font-mono text-2xl font-bold text-primary">
            {atsScore}/100
          </span>
        </div>
        <CardDescription>
          {isBn
            ? "আপনার সিভিতে যে আন্তর্জাতিক মানগুলো পূরণ হয়েছে সেগুলো টিক দিন।"
            : "Check off the international standards your CV meets."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <Progress value={atsScore} />
        <div className="space-y-3">
          {rules.map((rule) => (
            <label
              key={rule.id}
              className="flex cursor-pointer items-start gap-3 rounded-lg bg-muted/50 p-3 text-sm hover:bg-secondary/50"
            >
              <Checkbox
                checked={checkedRules.includes(rule.id)}
                onCheckedChange={() => onToggleRule(rule.id)}
                className="mt-0.5"
              />
              <span className="flex-1 text-xs leading-relaxed text-foreground">
                {rule.label}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                +{rule.points}
              </span>
            </label>
          ))}
        </div>
        <div className="flex items-start gap-2 rounded-xl bg-secondary/50 p-3.5 text-xs text-muted-foreground">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <span>
            {isBn
              ? "সিভি সাজানো নিয়ে প্রশ্নের জন্য সরাসরি কন্টাক্ট পেজে মেসেজ দিন।"
              : "Message the HELPER desk anytime for direct CV guidance."}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
