"use client";

import * as React from "react";
import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import {
  GC_TIME,
  isApiError,
  shouldRetryQuery,
  STALE_TIME,
} from "@/lib/api";

function makeQueryClient() {
  return new QueryClient({
    queryCache: new QueryCache({
      onError: (error) => {
        if (process.env.NODE_ENV === "development") {
          console.warn(
            "[QueryCache]",
            isApiError(error) ? `${error.kind}:${error.code}` : error
          );
        }
      },
    }),
    mutationCache: new MutationCache({
      onError: (error) => {
        if (process.env.NODE_ENV === "development") {
          console.warn(
            "[MutationCache]",
            isApiError(error) ? `${error.kind}:${error.code}` : error
          );
        }
      },
    }),
    defaultOptions: {
      queries: {
        staleTime: STALE_TIME.dynamic,
        gcTime: GC_TIME.default,
        retry: (failureCount, error) => shouldRetryQuery(failureCount, error),
        refetchOnWindowFocus: false,
      },
      mutations: {
        retry: 0,
      },
    },
  });
}

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = React.useState(() => makeQueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {process.env.NODE_ENV === "development" && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}
