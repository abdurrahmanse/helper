import { ChannelLinkButton } from "@/components/atoms";
import { siteConfig } from "@/config/site";
import type { SocialLinksBarProps } from "@/components/shared/types";
import { cn } from "@/lib/utils";

export function SocialLinksBar({
  variant = "pills",
  className,
}: SocialLinksBarProps) {
  const buttonVariant = variant === "icons" ? "icon" : "pill";

  return (
    <div
      className={cn(
        variant === "icons"
          ? "flex items-center gap-2"
          : "flex flex-wrap items-center gap-2",
        className
      )}
    >
      <ChannelLinkButton
        platform="youtube"
        href={siteConfig.social.youtube}
        variant={buttonVariant}
      />
      <ChannelLinkButton
        platform="facebook"
        href={siteConfig.social.facebook}
        variant={buttonVariant}
      />
    </div>
  );
}
