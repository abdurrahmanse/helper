import { Container } from "@/components/shared/container";
import { Skeleton } from "@/components/ui/skeleton";

export function HeroSkeleton() {
  return (
    <section className="border-b border-border py-14 sm:py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <Skeleton className="h-8 w-64 rounded-full" />
            <Skeleton className="h-12 w-5/6" />
            <Skeleton className="h-12 w-2/3" />
            <Skeleton className="h-4 w-full max-w-lg" />
            <div className="flex gap-3 pt-2">
              <Skeleton className="h-12 w-36 rounded-full" />
              <Skeleton className="h-12 w-32 rounded-full" />
            </div>
            <div className="grid grid-cols-3 gap-4 border-t border-border pt-6">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-3.5">
            <Skeleton className="aspect-[16/10] w-full rounded-3xl" />
            <div className="grid grid-cols-2 gap-3.5">
              <Skeleton className="aspect-[16/10] w-full rounded-2xl" />
              <Skeleton className="aspect-[16/10] w-full rounded-2xl" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
