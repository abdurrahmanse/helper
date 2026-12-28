import { ContactSkeleton, PageLoadingShell } from "@/components/skeletons";

export default function AssessmentLoading() {
  return (
    <PageLoadingShell containerClassName="max-w-3xl py-12 sm:py-16">
      <ContactSkeleton />
    </PageLoadingShell>
  );
}
