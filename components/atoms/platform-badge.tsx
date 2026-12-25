import { StatusPill } from "@/components/atoms/status-pill";
import { FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";
import type { PlatformBadgeProps } from "@/components/atoms/types";

export function PlatformBadge({
  platform,
  label,
  className,
}: PlatformBadgeProps) {
  const isYoutube = platform === "youtube";

  return (
    <StatusPill
      tone={platform}
      size="xs"
      icon={
        isYoutube ? (
          <YoutubeIcon className="h-3.5 w-3.5" />
        ) : (
          <FacebookIcon className="h-3.5 w-3.5" />
        )
      }
      className={className}
    >
      {label ?? (isYoutube ? "YouTube" : "Facebook")}
    </StatusPill>
  );
}
