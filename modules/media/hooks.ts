"use client";

import {
  useApiMutation,
  useContentQuery,
  useToggleBookmarkMutation,
} from "@/hooks";
import { queryKeys } from "@/lib/query-keys";
import { creatorChannels, videoGuides } from "@/data";
import type { VideoPlatform } from "@/modules/media/types";
import { useAppPreferencesStore } from "@/stores";

const loadRepo = () =>
  import("@/modules/media/repository").then((m) => m.mediaRepository);

export function useVideosQuery(platform: "all" | VideoPlatform = "all") {
  const fallback =
    platform === "all"
      ? videoGuides
      : videoGuides.filter((v) => v.platform === platform);

  return useContentQuery({
    queryKey: queryKeys.media.list(platform),
    queryFn: async (signal) => (await loadRepo()).getVideos(platform, signal),
    fallback,
    keepPrevious: true,
  });
}

export function useCreatorChannelsQuery() {
  return useContentQuery({
    queryKey: queryKeys.media.channels,
    queryFn: async (signal) => (await loadRepo()).getChannels(signal),
    fallback: creatorChannels,
  });
}

export function useBookmarkVideoMutation() {
  const toggleSavedVideo = useAppPreferencesStore((s) => s.toggleSavedVideo);

  return useToggleBookmarkMutation({
    mutationFn: async (vars: { id: string; saved: boolean }) =>
      (await loadRepo()).toggleBookmark(vars),
    onToggleStore: toggleSavedVideo,
    messages: {
      savedBn: "ভিডিওটি আপনার ওয়াচলিস্টে সেভ হয়েছে।",
      removedBn: "ভিডিওটি ওয়াচলিস্ট থেকে সরানো হয়েছে।",
      savedEn: "Video saved to your watchlist.",
      removedEn: "Video removed from watchlist.",
    },
  });
}

export function useTrackVideoViewMutation() {
  return useApiMutation({
    mutationFn: async (vars: { id: string; platform: VideoPlatform }) =>
      (await loadRepo()).trackView(vars),
    silent: true,
  });
}
