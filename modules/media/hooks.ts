"use client";

import { useContentQuery } from "@/hooks";
import { queryKeys } from "@/lib/query-keys";
import { creatorChannels, videoGuides } from "@/data";
import { mediaRepository } from "@/modules/media/repository";
import type { VideoPlatform } from "@/modules/media/types";

export function useVideosQuery(platform: "all" | VideoPlatform = "all") {
  const fallback =
    platform === "all"
      ? videoGuides
      : videoGuides.filter((v) => v.platform === platform);

  return useContentQuery({
    queryKey: queryKeys.media.list(platform),
    queryFn: (signal) => mediaRepository.getVideos(platform, signal),
    fallback,
    keepPrevious: true,
  });
}

export function useCreatorChannelsQuery() {
  return useContentQuery({
    queryKey: queryKeys.media.channels,
    queryFn: (signal) => mediaRepository.getChannels(signal),
    fallback: creatorChannels,
  });
}
