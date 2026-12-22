"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { contactRepository } from "@/modules/marketing/repository";
import type { ContactInquiryInput } from "@/modules/marketing/schema";

export function useContactMutation(onSuccessCallback?: () => void) {
  return useMutation({
    mutationFn: (payload: ContactInquiryInput) =>
      contactRepository.submit(payload),
    onSuccess: (result) => {
      if (result.ok) {
        toast.success(result.message);
        onSuccessCallback?.();
      } else {
        toast.error(result.message);
      }
    },
    onError: (err) => {
      toast.error(
        err instanceof Error
          ? err.message
          : "Unable to send inquiry right now. Please try WhatsApp."
      );
    },
  });
}
