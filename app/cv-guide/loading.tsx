import { CardGridSkeleton, PageLoadingShell } from "@/components/skeletons";

export default function CvGuideLoading() {
  return (
    <PageLoadingShell>
      <CardGridSkeleton count={4} columns={2} withMedia={false} />
    </PageLoadingShell>
  );
}
