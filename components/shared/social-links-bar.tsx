import { siteConfig } from "@/config/site";
import { FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";
import { cn } from "@/lib/utils";

interface SocialLinksBarProps {
  variant?: "pills" | "icons";
  className?: string;
}

export function SocialLinksBar({
  variant = "pills",
  className,
}: SocialLinksBarProps) {
  if (variant === "icons") {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <a
          href={siteConfig.social.youtube}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-[#DC2626] hover:text-white"
        >
          <YoutubeIcon className="h-4 w-4" />
        </a>
        <a
          href={siteConfig.social.facebook}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-[#1877F2] hover:text-white"
        >
          <FacebookIcon className="h-4 w-4" />
        </a>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <a
        href={siteConfig.social.youtube}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full bg-[#DC2626] px-3 py-1 text-xs font-semibold text-white transition-opacity hover:opacity-90"
      >
        <YoutubeIcon className="h-3.5 w-3.5" />
        YouTube
      </a>
      <a
        href={siteConfig.social.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full bg-[#1877F2] px-3 py-1 text-xs font-semibold text-white transition-opacity hover:opacity-90"
      >
        <FacebookIcon className="h-3.5 w-3.5" />
        Facebook
      </a>
    </div>
  );
}
