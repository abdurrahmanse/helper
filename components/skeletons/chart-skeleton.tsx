import { Skeleton } from "@/components/ui/skeleton";

export function ChartSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-5 w-64 max-w-full" />
        <Skeleton className="h-3.5 w-96 max-w-full" />
      </div>
      <div className="flex h-[280px] items-end gap-4 pt-6">
        {[65, 82, 54, 74, 92, 48].map((h, i) => (
          <Skeleton
            key={i}
            className="flex-1 rounded-t-xl rounded-b-none"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  );
}
