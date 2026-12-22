import { Container } from "@/components/shared/container";
import { Skeleton } from "@/components/ui/skeleton";

export function ContactSkeleton() {
  return (
    <Container className="py-16">
      <div className="grid overflow-hidden rounded-[2rem] border border-border bg-card lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-4 bg-muted/40 p-8 sm:p-10">
          <div className="flex items-center gap-3">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-36" />
            </div>
          </div>
          <Skeleton className="h-9 w-5/6" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
        <div className="lg:col-span-7 space-y-4 p-8 sm:p-10">
          <div className="grid gap-4 sm:grid-cols-2">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-11 w-full rounded-full" />
        </div>
      </div>
    </Container>
  );
}
