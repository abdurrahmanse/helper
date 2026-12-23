"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { queryKeys } from "@/lib/query-keys";
import { officialPortalsData } from "@/data/portals";
import { testimonialsData } from "@/data/testimonials";
import {
  contactRepository,
  marketingRepository,
} from "@/modules/marketing/repository";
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

export function usePortalsQuery() {
  return useQuery({
    queryKey: queryKeys.marketing.portals,
    queryFn: () => marketingRepository.getPortals(),
    initialData: officialPortalsData,
  });
}

export function useTestimonialsQuery() {
  return useQuery({
    queryKey: queryKeys.marketing.testimonials,
    queryFn: () => marketingRepository.getTestimonials(),
    initialData: [...testimonialsData],
  });
}
