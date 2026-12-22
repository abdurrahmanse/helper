import {
  ContactSkeleton,
  PageBannerSkeleton,
} from "@/components/skeletons";

export default function ContactLoading() {
  return (
    <>
      <PageBannerSkeleton />
      <ContactSkeleton />
    </>
  );
}
