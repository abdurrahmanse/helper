import { CardGridSkeleton, PageLoadingShell } from "@/components/skeletons";

export default function ProfessionsLoading() {
  return (
    <PageLoadingShell>
      <CardGridSkeleton count={6} columns={3} withMedia />
    </PageLoadingShell>
  );
}
