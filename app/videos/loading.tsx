import { Container } from "@/components/shared/container";
import {
  PageBannerSkeleton,
  VideoGridSkeleton,
} from "@/components/skeletons";

export default function VideosLoading() {
  return (
    <>
      <PageBannerSkeleton />
      <Container className="py-16">
        <VideoGridSkeleton count={4} />
      </Container>
    </>
  );
}
