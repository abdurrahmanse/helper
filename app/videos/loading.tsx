import { PageLoadingShell, VideoGridSkeleton } from "@/components/skeletons";

export default function VideosLoading() {
  return (
    <PageLoadingShell>
      <VideoGridSkeleton count={4} />
    </PageLoadingShell>
  );
}
