import {
  CardGridSkeleton,
  ChartSkeleton,
  PageLoadingShell,
} from "@/components/skeletons";

export default function DestinationsLoading() {
  return (
    <PageLoadingShell containerClassName="space-y-12 py-16">
      <ChartSkeleton />
      <CardGridSkeleton count={6} columns={3} withMedia />
    </PageLoadingShell>
  );
}
