import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface CardGridSkeletonProps {
  count?: number;
  columns?: 2 | 3 | 4;
  withMedia?: boolean;
}

const columnClasses = {
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 xs:grid-cols-2 lg:grid-cols-4",
} as const;

export function CardGridSkeleton({
  count = 6,
  columns = 3,
  withMedia = true,
}: CardGridSkeletonProps) {
  return (
    <div className={cn("grid gap-5 sm:gap-6", columnClasses[columns])}>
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
