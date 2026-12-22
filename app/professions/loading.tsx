import { Container } from "@/components/shared/container";
import {
  CardGridSkeleton,
  PageBannerSkeleton,
} from "@/components/skeletons";

export default function ProfessionsLoading() {
  return (
    <>
      <PageBannerSkeleton />
      <Container className="py-16">
        <CardGridSkeleton count={6} columns={3} withMedia />
      </Container>
    </>
  );
}
