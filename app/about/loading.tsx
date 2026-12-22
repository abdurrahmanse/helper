import { Container } from "@/components/shared/container";
import {
  CardGridSkeleton,
  PageBannerSkeleton,
} from "@/components/skeletons";

export default function AboutLoading() {
  return (
    <>
      <PageBannerSkeleton />
      <Container className="py-16">
        <CardGridSkeleton count={3} columns={3} withMedia={false} />
      </Container>
    </>
  );
}
