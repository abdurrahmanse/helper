import { API_ENDPOINTS } from "@/config/endpoints";
import {
  actionAckSchema,
  bookmarkResponseSchema,
  createMutation,
  createResource,
} from "@/lib/api";
import { creatorChannels, videoGuides } from "@/data";
import {
  creatorChannelsSchema,
  videoListSchema,
  type CreatorChannels,
} from "@/modules/media/schema";
import type { VideoGuide, VideoPlatform } from "@/modules/media/types";

const fetchVideos = createResource<VideoGuide[]>({
  endpoint: API_ENDPOINTS.media.videos,
  schema: videoListSchema,
  local: (params) => {
    const platform = params?.platform;
    return !platform || platform === "all"
      ? videoGuides
      : videoGuides.filter((v) => v.platform === platform);
  },
});

const fetchChannels = createResource<CreatorChannels>({
  endpoint: API_ENDPOINTS.media.channels,
  schema: creatorChannelsSchema,
  local: () => creatorChannels,
});

const toggleVideoBookmark = createMutation<
  { id: string; saved: boolean },
  { ok: boolean; id: string; saved: boolean }
>({
  method: "POST",
  endpoint: ({ id }) => API_ENDPOINTS.media.bookmarkVideo(id),
  schema: bookmarkResponseSchema,
  local: ({ id, saved }) => ({ ok: true, id, saved }),
});

const recordVideoView = createMutation<
  { id: string; platform: VideoPlatform },
  { ok: boolean; timestamp?: string }
>({
  method: "POST",
  endpoint: ({ id }) => API_ENDPOINTS.media.trackView(id),
  schema: actionAckSchema,
  local: () => ({ ok: true, timestamp: new Date().toISOString() }),
});

export const mediaRepository = {
  getVideos: (
    platform: "all" | VideoPlatform = "all",
    signal?: AbortSignal
  ): Promise<VideoGuide[]> =>
    fetchVideos(platform === "all" ? undefined : { platform }, signal),

  getChannels: (signal?: AbortSignal): Promise<CreatorChannels> =>
    fetchChannels(undefined, signal),

  toggleBookmark: toggleVideoBookmark,
  trackView: recordVideoView,
};
