"use client";

import * as React from "react";
import { ErrorState } from "@/components/shared/error-state";

interface QueryBoundaryProps {
  isLoading: boolean;
  isError?: boolean;
  errorMessage?: string;
  onRetry?: () => void;
  fallback: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Standardized data-rendering boundary:
 * renders Skeleton fallback while loading, ErrorState with retry on failure,
 * and children once data is ready.
 */
export function QueryBoundary({
  isLoading,
  isError,
  errorMessage,
  onRetry,
  fallback,
  children,
}: QueryBoundaryProps) {
  if (isLoading) return <>{fallback}</>;
  if (isError) return <ErrorState message={errorMessage} onRetry={onRetry} />;
  return <>{children}</>;
}
