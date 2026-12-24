"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query-keys";
import { creatorChannels, videoGuides } from "@/modules/media/data";
import { mediaRepository } from "@/modules/media/repository";
import type { VideoPlatform } from "@/modules/media/types";

export function useVideosQuery(platform: "all" | VideoPlatform = "all") {
  const initialData =
    platform === "all"
      ? videoGuides
      : videoGuides.filter((v) => v.platform === platform);

  return useQuery({
    queryKey: queryKeys.media.list(platform),
    queryFn: () => mediaRepository.getVideos(platform),
    initialData,
    placeholderData: keepPreviousData,
  });
}

export function useCreatorChannelsQuery() {
  return useQuery({
    queryKey: queryKeys.media.channels,
    queryFn: () => mediaRepository.getChannels(),
    initialData: creatorChannels,
  });
}
