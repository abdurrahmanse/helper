import { Container } from "@/components/shared/container";
import { PageBannerSkeleton } from "@/components/skeletons/page-banner-skeleton";
import type { PageLoadingShellProps } from "@/components/skeletons/types";

export function PageLoadingShell({
  children,
  containerClassName = "py-16",
}: PageLoadingShellProps) {
  return (
    <>
      <PageBannerSkeleton />
      <Container className={containerClassName}>{children}</Container>
    </>
  );
}
