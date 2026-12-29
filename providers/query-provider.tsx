"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { GC_TIME, STALE_TIME } from "@/lib/api/query-config";
import { isApiError } from "@/lib/api/errors";
import { shouldRetryQuery } from "@/lib/api/retry-policy";

const ReactQueryDevtools =
  process.env.NODE_ENV === "development" &&
  process.env.NEXT_PUBLIC_QUERY_DEVTOOLS === "true"
    ? dynamic(
        () =>
          import("@tanstack/react-query-devtools").then(
            (mod) => mod.ReactQueryDevtools
          ),
        { ssr: false }
      )
    : null;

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
      {ReactQueryDevtools && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  );
}
