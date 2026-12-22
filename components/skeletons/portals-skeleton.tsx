import { Container } from "@/components/shared/container";
import { Skeleton } from "@/components/ui/skeleton";

export function PortalsSkeleton() {
  return (
    <section className="border-y border-border bg-card py-14">
      <Container className="space-y-6">
        <Skeleton className="h-8 w-72 max-w-full" />
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-2xl" />
          ))}
        </div>
      </Container>
    </section>
  );
}
