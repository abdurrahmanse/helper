import type * as React from "react";

export interface CardGridSkeletonProps {
  count?: number;
  columns?: 2 | 3 | 4;
  withMedia?: boolean;
}

export interface PageLoadingShellProps {
  children: React.ReactNode;
  containerClassName?: string;
}
