"use client";

import { Button } from "@/src/components/ui/button";
import { Container } from "@/src/components/shared/container";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container className="py-24 text-center space-y-4">
      <h2 className="text-2xl font-bold">Something went wrong</h2>
      <p className="text-sm text-muted-foreground">
        An unexpected error occurred while loading this page.
      </p>
      <Button onClick={() => reset()}>Try Again</Button>
    </Container>
  );
}
