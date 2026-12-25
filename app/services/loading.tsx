import { CardGridSkeleton, PageLoadingShell } from "@/components/skeletons";

export default function ServicesLoading() {
  return (
    <PageLoadingShell containerClassName="space-y-10 py-16">
      <CardGridSkeleton count={3} columns={3} withMedia />
      <CardGridSkeleton count={6} columns={3} withMedia={false} />
    </PageLoadingShell>
  );
}
