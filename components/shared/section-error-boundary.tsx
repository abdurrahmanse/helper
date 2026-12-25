"use client";

import * as React from "react";
import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { ErrorState } from "@/components/shared/error-state";
import type {
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState,
} from "@/components/shared/types";

class ReactErrorBoundary extends React.Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  state: SectionErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): SectionErrorBoundaryState {
    return { hasError: true };
  }

  private handleReset = () => {
    this.props.onReset?.();
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorState
          message={this.props.fallbackMessage}
          onRetry={this.handleReset}
        />
      );
    }
    return this.props.children;
  }
}

export function SectionErrorBoundary({
  children,
  fallbackMessage,
}: {
  children: React.ReactNode;
  fallbackMessage?: string;
}) {
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <ReactErrorBoundary onReset={reset} fallbackMessage={fallbackMessage}>
          {children}
        </ReactErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
}
