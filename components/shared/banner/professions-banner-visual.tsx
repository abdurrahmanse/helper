"use client";

import { Briefcase, Stethoscope } from "lucide-react";
import { ImageOverlayTile } from "@/components/cards";
import { APP_IMAGES } from "@/constants";

export function ProfessionsBannerVisual({ isBn }: { isBn: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-3.5">
      <ImageOverlayTile
        src={APP_IMAGES.visualHealthcare}
        alt="Bangladeshi doctors and nurses abroad"
        preload
        sizes="(max-width: 1024px) 50vw, 22vw"
        className="aspect-3/4 bg-muted"
      >
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-brand-teal px-2.5 py-1 text-[10px] font-bold text-white">
          <Stethoscope className="h-3 w-3" />
          {isBn ? "হেলথকেয়ার" : "Healthcare"}
        </span>
      </ImageOverlayTile>

      <ImageOverlayTile
        src={APP_IMAGES.engineeringTech}
        alt="Bangladeshi engineers and skilled trades"
        sizes="(max-width: 1024px) 50vw, 22vw"
        className="mt-6 aspect-3/4 bg-muted"
      >
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[10px] font-bold text-white">
          <Briefcase className="h-3 w-3" />
          {isBn ? "ইঞ্জিনিয়ারিং ও টেক" : "Eng & Tech"}
        </span>
      </ImageOverlayTile>
    </div>
  );
}
