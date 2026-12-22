import { Container } from "@/src/components/shared/container";

export default function Loading() {
  return (
    <Container className="py-24">
      <div className="mx-auto max-w-xl space-y-4">
        <div className="h-6 w-40 animate-pulse rounded-lg bg-muted" />
        <div className="h-10 w-full animate-pulse rounded-xl bg-muted" />
        <div className="h-4 w-3/4 animate-pulse rounded-lg bg-muted" />
      </div>
    </Container>
  );
}
