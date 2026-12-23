"use client";

import { useMutation } from "@tanstack/react-query";
import confetti from "canvas-confetti";
import { toast } from "sonner";
import { assessmentRepository } from "@/modules/assessment/repository";
import type { AssessmentFormValues } from "@/modules/assessment/schema";

export function useAssessmentMutation(
  onReference?: (referenceCode: string) => void
) {
  return useMutation({
    mutationFn: (payload: AssessmentFormValues) =>
      assessmentRepository.submit(payload),
    onSuccess: (result) => {
      if (result.ok && result.referenceCode) {
        confetti({ particleCount: 80, spread: 65, origin: { y: 0.65 } });
        toast.success(result.message);
        onReference?.(result.referenceCode);
      } else {
        toast.error(result.message);
      }
    },
    onError: (err) => {
      toast.error(
        err instanceof Error
          ? err.message
          : "Unable to submit assessment right now."
      );
    },
  });
}
