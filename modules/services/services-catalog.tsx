"use client";

import { useServicesQuery } from "@/modules/services/hooks";
import { ServiceCard } from "@/modules/services/service-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VisualFrame } from "@/components/shared/visual-frame";
import { CardGridSkeleton } from "@/components/skeletons";
import { QueryBoundary } from "@/components/shared/query-boundary";
import { useLocale } from "@/providers/locale-provider";

const categories = [
  { value: "all", label: "All Services", labelBn: "সব সার্ভিস" },
  { value: "cv", label: "CV & Profile", labelBn: "সিভি ও প্রোফাইল" },
  { value: "documents", label: "Passport & Attestation", labelBn: "পাসপোর্ট ও সত্যায়ন" },
  { value: "credentialing", label: "Licensing", labelBn: "লাইসেন্সিং" },
  { value: "applications", label: "Direct Applications", labelBn: "সরাসরি আবেদন" },
] as const;

export function ServicesCatalog() {
  const { locale } = useLocale();
  const isBn = locale === "bn";
  const { data: items = [], isPending, isError, refetch } = useServicesQuery();

  return (
    <div className="space-y-12">
      <div className="grid gap-5 md:grid-cols-3">
        <VisualFrame
          src="/images/cv-documents-desk.jpg"
          alt="International CV and passport preparation"
          badge={isBn ? "সিভি ও ডকুমেন্টস" : "CV & Docs"}
          caption={isBn ? "ATS সিভি, পাসপোর্ট ও সত্যায়ন" : "ATS CVs, Passports & Attestation"}
          aspect="video"
        />
        <VisualFrame
          src="/images/visual-healthcare.svg"
          alt="Healthcare licensing support"
          badge={isBn ? "হেলথকেয়ার" : "Healthcare"}
          caption={isBn ? "ডাক্তার ও নার্স লাইসেন্সিং" : "Doctors & Nurses Licensing"}
          aspect="video"
        />
        <VisualFrame
          src="/images/visual-direct-apply.svg"
          alt="Direct employer applications"
          badge={isBn ? "সরাসরি আবেদন" : "Direct Apply"}
          caption={isBn ? "সরাসরি বিদেশি প্রতিষ্ঠানে আবেদন" : "Apply Straight to Global Employers"}
          aspect="video"
        />
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-6">
          {categories.map((cat) => (
            <TabsTrigger key={cat.value} value={cat.value}>
              {isBn ? cat.labelBn : cat.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((cat) => {
          const filtered =
            cat.value === "all"
              ? items
              : items.filter((item) => item.category === cat.value);
          return (
            <TabsContent key={cat.value} value={cat.value}>
              <QueryBoundary
                isLoading={isPending}
                isError={isError}
                onRetry={() => refetch()}
                fallback={
                  <CardGridSkeleton count={6} columns={3} withMedia={false} />
                }
              >
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filtered.map((service) => (
                    <ServiceCard key={service.id} service={service} />
                  ))}
                </div>
              </QueryBoundary>
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
