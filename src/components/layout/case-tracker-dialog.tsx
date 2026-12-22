"use client";

import * as React from "react";
import { ShieldCheck, FileSearch } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/src/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/src/components/ui/input-otp";
import { Badge } from "@/src/components/ui/badge";
import { formatDisplayDate } from "@/src/lib/formatters";

const DEMO_STAGES = [
  "CV & ATS Formatting Approved",
  "Passport & Police Clearance Verified",
  "MOFA / Embassy Attestation Queued",
  "Employer Interview Shortlisted",
];

export function CaseTrackerDialog() {
  const [code, setCode] = React.useState("");
  const [statusIndex, setStatusIndex] = React.useState<number | null>(null);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length < 6) {
      toast.error("Please enter all 6 digits of your ProbashPath case PIN.");
      return;
    }
    const idx = Number(code[code.length - 1]) % DEMO_STAGES.length;
    setStatusIndex(idx);
    toast.success(`Case PP-${code} located.`);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="hidden lg:inline-flex gap-1.5">
          <FileSearch className="h-4 w-4 text-primary" />
          Track Case
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Track Facilitation Case</DialogTitle>
          <DialogDescription>
            Enter your 6-digit ProbashPath reference PIN to view your live
            documentation &amp; filing milestone (try any 6 digits, e.g. 240891).
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleLookup} className="space-y-5 pt-2">
          <div className="flex flex-col items-center gap-3">
            <InputOTP maxLength={6} value={code} onChange={setCode}>
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </div>

          <Button type="submit" className="w-full">
            Check Milestone Status
          </Button>
        </form>

        {statusIndex !== null && (
          <div className="rounded-xl border border-border bg-secondary/50 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-primary">
                CASE #PP-{code}
              </span>
              <Badge variant="success">
                <ShieldCheck className="h-3 w-3" /> Active File
              </Badge>
            </div>
            <p className="text-sm font-medium text-foreground">
              Current Stage: {DEMO_STAGES[statusIndex]}
            </p>
            <p className="text-xs text-muted-foreground">
              Last desk update: {formatDisplayDate(new Date())} • Dhaka Facilitation Desk
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
