"use client";

import * as React from "react";
import { useApiMutation, useContentQuery, usePrefetch } from "@/hooks";
import { STALE_TIME } from "@/lib/api/query-config";
import { queryKeys } from "@/lib/query-keys";
import { serviceItems } from "@/data";
import { useAppPreferencesStore } from "@/stores";

const loadRepo = () =>
  import("@/modules/services/repository").then((m) => m.servicesRepository);

export function useServicesQuery() {
  return useContentQuery({
    queryKey: queryKeys.services.all,
    queryFn: async (signal) => (await loadRepo()).getAll(signal),
    fallback: serviceItems,
  });
}

export function useServiceDetailQuery(slug: string) {
  const fallback = serviceItems.find((item) => item.id === slug) ?? null;

  return useContentQuery({
    queryKey: queryKeys.services.detail(slug),
    queryFn: async (signal) => (await loadRepo()).getBySlug(slug, signal),
    fallback,
    enabled: Boolean(slug),
  });
}

export function usePrefetchServiceDetail() {
  const prefetch = usePrefetch();

  return React.useCallback(
    (slug: string) => {
      prefetch({
        queryKey: queryKeys.services.detail(slug),
        queryFn: async (signal) => (await loadRepo()).getBySlug(slug, signal),
        staleTime: STALE_TIME.dynamic,
      });
    },
    [prefetch]
  );
}

export function useBookmarkServiceMutation() {
  const locale = useAppPreferencesStore((s) => s.locale);
  const toggleSavedService = useAppPreferencesStore((s) => s.toggleSavedService);

  return useApiMutation({
    mutationFn: async (vars: { slug: string; saved: boolean }) =>
      (await loadRepo()).toggleBookmark(vars),
    onSuccess: (data) => {
      toggleSavedService(data.id);
    },
    successMessage: (data) =>
      locale === "bn"
        ? data.saved
          ? "সার্ভিসটি আপনার তালিকায় সেভ হয়েছে।"
          : "সার্ভিসটি সেভ তালিকা থেকে সরানো হয়েছে।"
        : data.saved
          ? "Service saved to your shortlist."
          : "Service removed from shortlist.",
  });
}

export function useRequestServiceGuidanceMutation() {
  return useApiMutation({
    mutationFn: async (vars: { slug: string; locale: string }) =>
      (await loadRepo()).requestGuidance(vars),
    resolveOutcome: (res) => ({ ok: res.ok, message: res.message }),
  });
}
