import { Container } from "@/components/shared/container";
import { Skeleton } from "@/components/ui/skeleton";

export function TestimonialsSkeleton() {
  return (
    <section className="py-16">
      <Container className="space-y-8">
        <Skeleton className="h-8 w-64" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-52 w-full rounded-3xl" />
          ))}
        </div>
      </Container>
    </section>
  );
}
