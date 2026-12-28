"use client";

import { useApiMutation, useContentQuery } from "@/hooks";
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
  const locale = useAppPreferencesStore((s) => s.locale);
  const toggleSavedVideo = useAppPreferencesStore((s) => s.toggleSavedVideo);

  return useApiMutation({
    mutationFn: async (vars: { id: string; saved: boolean }) =>
      (await loadRepo()).toggleBookmark(vars),
    onSuccess: (data) => {
      toggleSavedVideo(data.id);
    },
    successMessage: (data) =>
      locale === "bn"
        ? data.saved
          ? "ভিডিওটি আপনার ওয়াচলিস্টে সেভ হয়েছে।"
          : "ভিডিওটি ওয়াচলিস্ট থেকে সরানো হয়েছে।"
        : data.saved
          ? "Video saved to your watchlist."
          : "Video removed from watchlist.",
  });
}

export function useTrackVideoViewMutation() {
  return useApiMutation({
    mutationFn: async (vars: { id: string; platform: VideoPlatform }) =>
      (await loadRepo()).trackView(vars),
    silent: true,
  });
}
