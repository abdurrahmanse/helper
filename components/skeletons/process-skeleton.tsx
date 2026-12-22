import { Container } from "@/components/shared/container";
import { Skeleton } from "@/components/ui/skeleton";

export function ProcessSkeleton() {
  return (
    <section className="border-y border-border bg-muted/40 py-16">
      <Container className="space-y-10">
        <div className="mx-auto max-w-md space-y-2.5 text-center">
          <Skeleton className="mx-auto h-5 w-24 rounded-full" />
          <Skeleton className="mx-auto h-8 w-64" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-40 w-full rounded-2xl" />
          ))}
        </div>
      </Container>
    </section>
  );
}
