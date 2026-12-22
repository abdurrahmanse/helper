import { Container } from "@/components/shared/container";
import {
  BentoSkeleton,
  FaqSkeleton,
  HeroSkeleton,
  ProcessSkeleton,
  VideoGridSkeleton,
} from "@/components/skeletons";

export default function HomeLoading() {
  return (
    <>
      <HeroSkeleton />
      <Container className="py-16">
        <VideoGridSkeleton count={4} />
      </Container>
      <BentoSkeleton />
      <ProcessSkeleton />
      <FaqSkeleton />
    </>
  );
}
