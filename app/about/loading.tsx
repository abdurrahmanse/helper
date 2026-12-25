import { CardGridSkeleton, PageLoadingShell } from "@/components/skeletons";

export default function AboutLoading() {
  return (
    <PageLoadingShell>
      <CardGridSkeleton count={3} columns={3} withMedia={false} />
    </PageLoadingShell>
  );
}
