import type { Metadata } from "next";
import { PageCtaBanner, RelatedPagesStrip } from "@/components/shared";
import { LegalContentView } from "@/modules/marketing/legal-content-view";

export const metadata: Metadata = {
  title: "Disclaimer & Privacy Policy",
  description:
    "HELPER independent career guidance disclaimer, legal transparency commitment, and user privacy policy.",
};

export default function LegalPage() {
  return (
    <>
      <LegalContentView />
      <RelatedPagesStrip routes={["about", "services", "documents", "contact"]} />
      <PageCtaBanner />
    </>
  );
}
