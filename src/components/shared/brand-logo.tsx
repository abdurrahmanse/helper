import Link from "next/link";
import { Compass } from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { cn } from "@/src/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 group", className)}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform duration-200 group-hover:scale-105">
        <Compass className="h-5 w-5" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-bold tracking-tight text-foreground">
          {siteConfig.name}
        </span>
        <span className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
          Bangladesh → Global
        </span>
      </span>
    </Link>
  );
}
