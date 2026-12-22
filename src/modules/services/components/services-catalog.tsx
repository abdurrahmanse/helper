"use client";

import { serviceItems } from "@/src/modules/services/data/services-data";
import { ServiceCard } from "@/src/modules/services/components/service-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { VisualFrame } from "@/src/components/shared/visual-frame";

const categories = [
  { value: "all", label: "All Services" },
  { value: "cv", label: "CV & Profile" },
  { value: "documents", label: "Passport & Attestation" },
  { value: "credentialing", label: "Licensing" },
  { value: "applications", label: "Direct Applications" },
] as const;

export function ServicesCatalog() {
  return (
    <div className="space-y-12">
      <div className="grid gap-5 md:grid-cols-3">
        <VisualFrame
          src="/images/cv-documents-desk.jpg"
          alt="International CV and passport preparation"
          badge="CV & Docs"
          caption="ATS CVs, Passports & Attestation"
          aspect="video"
        />
        <VisualFrame
          src="/images/visual-healthcare.svg"
          alt="Healthcare licensing support"
          badge="Healthcare"
          caption="Doctors & Nurses Licensing"
          aspect="video"
        />
        <VisualFrame
          src="/images/visual-direct-apply.svg"
          alt="Direct employer applications"
          badge="Direct Apply"
          caption="Apply Straight to Global Employers"
          aspect="video"
        />
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-6">
          {categories.map((cat) => (
            <TabsTrigger key={cat.value} value={cat.value}>
              {cat.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((cat) => {
          const filtered =
            cat.value === "all"
              ? serviceItems
              : serviceItems.filter((item) => item.category === cat.value);
          return (
            <TabsContent key={cat.value} value={cat.value}>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
