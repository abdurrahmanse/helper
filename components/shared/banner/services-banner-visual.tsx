"use client";

import { FileCheck2 } from "lucide-react";
import { ImageOverlayTile } from "@/components/cards";
import { APP_IMAGES } from "@/constants";
import { useI18n } from "@/providers/locale-provider";

export function ServicesBannerVisual() {
  const { t } = useI18n();

  return (
    <div className="grid grid-cols-1 gap-3 xs:grid-cols-12">
      <ImageOverlayTile
        src={APP_IMAGES.cvDocumentsDesk}
        alt="International CV and legal documents"
        preload
        sizes="(max-width: 480px) 100vw, (max-width: 1024px) 60vw, 30vw"
        className="aspect-16/10 bg-[#0D1117] xs:col-span-7 xs:aspect-4/5"
      >
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-brand-teal px-3 py-1 text-[11px] font-bold text-white">
          <FileCheck2 className="h-3.5 w-3.5" />
          {t("banners.services.atsCv")}
        </span>
      </ImageOverlayTile>

      <div className="grid grid-cols-2 gap-3 xs:col-span-5 xs:flex xs:flex-col">
        <ImageOverlayTile
          src={APP_IMAGES.visualCvPassport}
          alt="Passport and BMET legal clearance"
          sizes="(max-width: 480px) 50vw, (max-width: 1024px) 40vw, 20vw"
          className="min-h-36 flex-1"
        >
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold text-white">
            {t("banners.services.passportBmet")}
          </span>
        </ImageOverlayTile>

        <ImageOverlayTile
          src={APP_IMAGES.visualDirectApply}
          alt="Direct overseas job applications"
          sizes="(max-width: 480px) 50vw, (max-width: 1024px) 40vw, 20vw"
          className="min-h-36 flex-1"
        >
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold text-primary-foreground">
            {t("banners.services.directApply")}
          </span>
        </ImageOverlayTile>
      </div>
    </div>
  );
}
