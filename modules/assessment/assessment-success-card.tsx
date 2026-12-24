"use client";

import { CheckCircle2 } from "lucide-react";
import { useLocale } from "@/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface AssessmentSuccessCardProps {
  referenceCode: string;
  onReset: () => void;
}

export function AssessmentSuccessCard({
  referenceCode,
  onReset,
}: AssessmentSuccessCardProps) {
  const { locale } = useLocale();
  const isBn = locale === "bn";

  return (
    <Card className="bg-secondary/40">
      <CardHeader className="space-y-3 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <CardTitle className="type-section">
          {isBn ? "অনুরোধ সফলভাবে গৃহীত হয়েছে" : "Assessment Request Received"}
        </CardTitle>
        <CardDescription>
          {isBn
            ? "নিচের রেফারেন্স কোডটি সংরক্ষণ করুন।"
            : "Save your reference code below for follow-up."}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <Badge variant="default" className="px-4 py-1.5 font-mono text-base">
          {referenceCode}
        </Badge>
        <Button variant="outline" onClick={onReset} className="rounded-full">
          {isBn ? "আরেকটি প্রোফাইল পাঠান" : "Submit Another Profile"}
        </Button>
      </CardContent>
    </Card>
  );
}
