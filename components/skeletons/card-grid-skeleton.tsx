import { Skeleton } from "@/components/ui/skeleton";
import { skeletonColumnClasses } from "@/components/skeletons/styles";
import type { CardGridSkeletonProps } from "@/components/skeletons/types";
import { cn } from "@/lib/utils";

export function CardGridSkeleton({
  count = 6,
  columns = 3,
  withMedia = true,
}: CardGridSkeletonProps) {
  return (
    <div className={cn("grid gap-5 sm:gap-6", skeletonColumnClasses[columns])}>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-2xl border border-border bg-card"
        >
          {withMedia && <Skeleton className="aspect-video w-full rounded-none" />}
          <div className="space-y-3 p-5">
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-5 w-4/5" />
            <Skeleton className="h-3.5 w-full" />
            <Skeleton className="h-3.5 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
