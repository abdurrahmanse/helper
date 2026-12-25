import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { APP_IMAGES } from "@/constants";
import type { FounderAvatarBadgeProps } from "@/components/atoms/types";
import { cn } from "@/lib/utils";

export function FounderAvatarBadge({
  name,
  subtitle,
  avatarSize = "sm",
  leadingSubtitleIcon,
  trailing,
  className,
}: FounderAvatarBadgeProps) {
  const isMd = avatarSize === "md";

  return (
    <div className={cn("flex items-center justify-between gap-3", className)}>
      <div className="flex min-w-0 items-center gap-3">
        <div
          className={cn(
            "relative shrink-0 overflow-hidden rounded-full ring-2 ring-brand-teal",
            isMd ? "h-12 w-12" : "h-10 w-10"
          )}
        >
          <Image
            src={APP_IMAGES.founderPortrait}
            alt={`${name} — HELPER`}
            fill
            sizes={isMd ? "48px" : "40px"}
            className="object-cover object-top"
          />
        </div>
        <div className="min-w-0">
          <p
            className={cn(
              "inline-flex items-center gap-1.5 truncate font-bold text-foreground",
              isMd ? "text-sm" : "text-xs"
            )}
          >
            {name}
            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-brand-teal" />
          </p>
          <p className="inline-flex items-center gap-1.5 truncate text-[11px] text-muted-foreground">
            {leadingSubtitleIcon}
            <span>{subtitle}</span>
          </p>
        </div>
      </div>
      {trailing}
    </div>
  );
}
