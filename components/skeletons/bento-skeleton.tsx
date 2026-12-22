import { Container } from "@/components/shared/container";
import { Skeleton } from "@/components/ui/skeleton";

export function BentoSkeleton() {
  return (
    <section className="py-16">
      <Container className="space-y-8">
        <div className="space-y-2.5">
          <Skeleton className="h-5 w-28 rounded-full" />
          <Skeleton className="h-9 w-72 max-w-full" />
        </div>
        <div className="grid gap-5 lg:grid-cols-12">
          <Skeleton className="lg:col-span-5 min-h-[360px] rounded-3xl" />
          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
            <Skeleton className="aspect-[16/11] w-full rounded-3xl" />
            <Skeleton className="aspect-[16/11] w-full rounded-3xl" />
            <Skeleton className="aspect-[16/11] w-full rounded-3xl" />
            <Skeleton className="aspect-[16/11] w-full rounded-3xl" />
          </div>
        </div>
      </Container>
    </section>
  );
}
