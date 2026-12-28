"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { resolveErrorMessage } from "@/lib/api/error-message";
import { useAppPreferencesStore } from "@/stores/app-preferences-store";
import type { ApiMutationOptions, OptimisticContext } from "@/hooks/types";

/**
 * Production-grade mutation wrapper: localized error toasts, success toasts,
 * cache invalidation and optional optimistic updates with automatic rollback.
 */
export function useApiMutation<TData, TVars = void>(
  options: ApiMutationOptions<TData, TVars>
) {
  const queryClient = useQueryClient();
  const locale = useAppPreferencesStore((s) => s.locale);

  return useMutation<TData, unknown, TVars, OptimisticContext | undefined>({
    mutationFn: options.mutationFn,

    onMutate: async (variables) => {
      if (!options.optimistic) return undefined;
      const { queryKey, update } = options.optimistic;
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData(queryKey);
      queryClient.setQueryData(queryKey, (old: unknown) =>
        update(old, variables)
      );
      return { previous, queryKey };
    },

    onSuccess: async (data, variables) => {
      const outcome = options.resolveOutcome?.(data) ?? {
        ok: true,
        message: options.successMessage?.(data),
      };

      if (!outcome.ok) {
        if (outcome.message) toast.error(outcome.message);
        return;
      }

      if (outcome.message) toast.success(outcome.message);
      if (options.invalidate?.length) {
        await Promise.all(
          options.invalidate.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey })
          )
        );
      }
      options.onSuccess?.(data, variables);
    },

    onError: (error, _variables, context) => {
      if (context) {
        queryClient.setQueryData(context.queryKey, context.previous);
      }
      if (!options.silent) {
        toast.error(resolveErrorMessage(error, locale));
      }
      options.onError?.(error);
    },
  });
}
