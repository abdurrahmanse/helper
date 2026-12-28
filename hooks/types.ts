import type { QueryKey } from "@tanstack/react-query";

export interface ContentQueryOptions<T> {
  queryKey: QueryKey;
  queryFn: (signal?: AbortSignal) => Promise<T>;
  fallback: T;
  staleTime?: number;
  enabled?: boolean;
  keepPrevious?: boolean;
}

export interface MutationOutcome {
  ok: boolean;
  message?: string | null;
}

export interface OptimisticUpdate<TVars> {
  queryKey: QueryKey;
  update: (previous: unknown, variables: TVars) => unknown;
}

export interface ApiMutationOptions<TData, TVars> {
  mutationFn: (variables: TVars) => Promise<TData>;
  invalidate?: readonly QueryKey[];
  resolveOutcome?: (data: TData) => MutationOutcome;
  successMessage?: (data: TData) => string | null | undefined;
  optimistic?: OptimisticUpdate<TVars>;
  silent?: boolean;
  onSuccess?: (data: TData, variables: TVars) => void;
  onError?: (error: unknown) => void;
}

export interface OptimisticContext {
  previous: unknown;
  queryKey: QueryKey;
}

export interface PrefetchOptions<T> {
  queryKey: QueryKey;
  queryFn: (signal?: AbortSignal) => Promise<T>;
  staleTime?: number;
}

export interface ApiActivity {
  fetching: number;
  mutating: number;
  isBusy: boolean;
}
