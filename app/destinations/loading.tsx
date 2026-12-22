import { Container } from "@/components/shared/container";
import {
  CardGridSkeleton,
  ChartSkeleton,
  PageBannerSkeleton,
} from "@/components/skeletons";

export default function DestinationsLoading() {
  return (
    <>
      <PageBannerSkeleton />
      <Container className="space-y-12 py-16">
        <ChartSkeleton />
        <CardGridSkeleton count={6} columns={3} withMedia />
      </Container>
    </>
  );
}
