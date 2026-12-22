import { Container } from "@/components/shared/container";
import { Skeleton } from "@/components/ui/skeleton";

export function FaqSkeleton() {
  return (
    <section className="border-t border-border bg-muted/35 py-16">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-3">
            <Skeleton className="h-5 w-20 rounded-full" />
            <Skeleton className="h-9 w-56" />
          </div>
          <div className="lg:col-span-7 space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full rounded-2xl" />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
