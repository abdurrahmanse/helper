import { CardGridSkeleton, PageLoadingShell } from "@/components/skeletons";

export default function DocumentsLoading() {
  return (
    <PageLoadingShell>
      <CardGridSkeleton count={6} columns={2} withMedia={false} />
    </PageLoadingShell>
  );
}
