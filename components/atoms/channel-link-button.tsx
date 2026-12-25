import { FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";
import type { ChannelLinkButtonProps } from "@/components/atoms/types";
import { cn } from "@/lib/utils";

export function ChannelLinkButton({
  platform,
  href,
  label,
  variant = "pill",
  size = "sm",
  className,
}: ChannelLinkButtonProps) {
  const isYoutube = platform === "youtube";
  const Icon = isYoutube ? YoutubeIcon : FacebookIcon;
  const defaultLabel = isYoutube ? "YouTube" : "Facebook";

  if (variant === "icon") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label ?? defaultLabel}
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:text-white",
          isYoutube ? "hover:bg-[#DC2626]" : "hover:bg-[#1877F2]",
          className
        )}
      >
        <Icon className="h-4 w-4" />
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 rounded-full font-bold text-white transition-transform hover:-translate-y-0.5",
        isYoutube ? "bg-[#DC2626]" : "bg-[#1877F2]",
        size === "md" ? "px-5 py-2.5 text-xs" : "px-3 py-1 text-xs",
        className
      )}
    >
      <Icon className={size === "md" ? "h-4 w-4" : "h-3.5 w-3.5"} />
      {label ?? defaultLabel}
    </a>
  );
}
