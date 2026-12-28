"use client";

import { useApiMutation } from "@/hooks";
import { assessmentRepository } from "@/modules/assessment/repository";
import type { AssessmentFormValues } from "@/modules/assessment/schema";

export function useAssessmentMutation(
  onReference?: (referenceCode: string) => void
) {
  return useApiMutation({
    mutationFn: (payload: AssessmentFormValues) =>
      assessmentRepository.submit(payload),
    resolveOutcome: (result) => ({
      ok: Boolean(result.ok && result.referenceCode),
      message: result.message,
    }),
    onSuccess: (result) => {
      if (result.referenceCode) {
        void import("canvas-confetti").then(({ default: confetti }) => {
          confetti({ particleCount: 80, spread: 65, origin: { y: 0.65 } });
        });
        onReference?.(result.referenceCode);
      }
    },
  });
}
