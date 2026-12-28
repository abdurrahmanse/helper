"use client";

import { TrendingUp } from "lucide-react";
import { ChannelLinkButton, StatusPill } from "@/components/atoms";
import { useCreatorChannelsQuery } from "@/modules/media/hooks";
import { useI18n } from "@/providers/locale-provider";

export function VideosBannerExtras() {
  const { t } = useI18n();
  const { data: creatorChannels } = useCreatorChannelsQuery();

  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      <ChannelLinkButton
        platform="youtube"
        href={creatorChannels.youtube.url}
        label={t("banners.videos.youtubeChannel")}
        size="md"
      />
      <ChannelLinkButton
        platform="facebook"
        href={creatorChannels.facebook.url}
        label={t("banners.videos.facebookPage")}
        size="md"
      />
      <StatusPill
        tone="muted"
        icon={<TrendingUp className="h-3.5 w-3.5 text-brand-teal" />}
        className="py-2"
      >
        {t("banners.videos.viewsBadge")}
      </StatusPill>
    </div>
  );
}
