import { Container } from "@/components/shared/container";
import {
  CardGridSkeleton,
  PageBannerSkeleton,
} from "@/components/skeletons";

export default function ServicesLoading() {
  return (
    <>
      <PageBannerSkeleton />
      <Container className="py-16 space-y-10">
        <CardGridSkeleton count={3} columns={3} withMedia />
        <CardGridSkeleton count={6} columns={3} withMedia={false} />
      </Container>
    </>
  );
}
