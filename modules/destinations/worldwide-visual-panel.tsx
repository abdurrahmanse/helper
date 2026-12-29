import Image from "next/image";
import { Globe2 } from "lucide-react";

export function WorldwideVisualPanel({ isBn }: { isBn: boolean }) {
  return (
    <div className="relative aspect-16/11 overflow-hidden rounded-2xl bg-muted lg:col-span-5">
      <Image
        src="/images/hero-global-routes.svg"
        alt="Worldwide open career guidance routes"
        fill
        sizes="(max-width: 1024px) 100vw, 40vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between rounded-xl bg-background/95 px-3.5 py-2.5">
        <span className="inline-flex items-center gap-2 text-xs font-bold text-foreground sm:text-[13px]">
          <Globe2 className="h-4 w-4 text-brand-teal" />
          {isBn ? "১৯০+ দেশ • সরাসরি গাইড" : "190+ Countries • Direct Guide"}
        </span>
        <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-accent-foreground">
          {isBn ? "ওপেন" : "OPEN"}
        </span>
      </div>
    </div>
  );
}
