"use client";

import Image from "next/image";
import { FileCheck2 } from "lucide-react";
import { APP_IMAGES } from "@/constants";

export function ServicesBannerVisual({ isBn }: { isBn: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-3 xs:grid-cols-12">
      <div className="relative aspect-16/10 overflow-hidden rounded-3xl bg-[#0D1117] xs:col-span-7 xs:aspect-4/5">
        <Image
          src={APP_IMAGES.cvDocumentsDesk}
          alt="International CV and legal documents"
          fill
          preload
          sizes="(max-width: 480px) 100vw, (max-width: 1024px) 60vw, 30vw"
          className="object-cover"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-brand-teal px-3 py-1 text-[11px] font-bold text-white">
          <FileCheck2 className="h-3.5 w-3.5" />
          {isBn ? "ATS সিভি" : "ATS CV"}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 xs:col-span-5 xs:flex xs:flex-col">
        <div className="relative min-h-36 flex-1 overflow-hidden rounded-3xl bg-card">
          <Image
            src={APP_IMAGES.visualCvPassport}
            alt="Passport and BMET legal clearance"
            fill
            sizes="(max-width: 480px) 50vw, (max-width: 1024px) 40vw, 20vw"
            className="object-cover"
          />
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold text-white">
            {isBn ? "পাসপোর্ট ও BMET" : "Passport & BMET"}
          </span>
        </div>
        <div className="relative min-h-36 flex-1 overflow-hidden rounded-3xl bg-card">
          <Image
            src={APP_IMAGES.visualDirectApply}
            alt="Direct overseas job applications"
            fill
            sizes="(max-width: 480px) 50vw, (max-width: 1024px) 40vw, 20vw"
            className="object-cover"
          />
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold text-primary-foreground">
            {isBn ? "সরাসরি আবেদন" : "Direct Apply"}
          </span>
        </div>
      </div>
    </div>
  );
}
