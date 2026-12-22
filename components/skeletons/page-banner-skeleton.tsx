import { Container } from "@/components/shared/container";
import { Skeleton } from "@/components/ui/skeleton";

export function PageBannerSkeleton() {
  return (
    <section className="border-b border-border py-12 sm:py-16">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <Skeleton className="h-6 w-32 rounded-full" />
            <Skeleton className="h-10 w-5/6 sm:h-12" />
            <Skeleton className="h-4 w-full max-w-xl" />
            <Skeleton className="h-4 w-2/3 max-w-lg" />
          </div>
          <div className="lg:col-span-5">
            <Skeleton className="aspect-video w-full rounded-2xl" />
          </div>
        </div>
      </Container>
    </section>
  );
}
