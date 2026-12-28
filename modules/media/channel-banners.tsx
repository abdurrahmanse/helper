"use client";

import { ArrowUpRight } from "lucide-react";
import { FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";
import { useCreatorChannelsQuery } from "@/modules/media/hooks";
import { useVideosPageConfigQuery } from "@/modules/marketing/page-config-hooks";

export function ChannelBanners({ isBn }: { isBn: boolean }) {
  const { data: creatorChannels } = useCreatorChannelsQuery();
  const { data: vidConfig } = useVideosPageConfigQuery();
  const videosPageData = vidConfig.pageData;
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <a
        href={creatorChannels.youtube.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#DC2626]/50 hover:shadow-md"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DC2626]/10 text-[#DC2626]">
            <YoutubeIcon className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-foreground">
              {isBn
                ? videosPageData.channelCta.youtube.bn
                : videosPageData.channelCta.youtube.en}
            </p>
            <p className="font-mono text-[11px] text-muted-foreground">
              {creatorChannels.youtube.handle}
            </p>
          </div>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DC2626]/10 text-[#DC2626] transition-transform group-hover:scale-110">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </a>

      <a
        href={creatorChannels.facebook.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1877F2]/50 hover:shadow-md"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1877F2]/10 text-[#1877F2]">
            <FacebookIcon className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-foreground">
              {isBn
                ? videosPageData.channelCta.facebook.bn
                : videosPageData.channelCta.facebook.en}
            </p>
            <p className="font-mono text-[11px] text-muted-foreground">
              {creatorChannels.facebook.handle}
            </p>
          </div>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1877F2]/10 text-[#1877F2] transition-transform group-hover:scale-110">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </a>
    </div>
  );
}
