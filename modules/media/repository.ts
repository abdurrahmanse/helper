import { API_ENDPOINTS } from "@/config/endpoints";
import { createResource } from "@/lib/api/create-resource";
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

export const mediaRepository = {
  getVideos: (
    platform: "all" | VideoPlatform = "all",
    signal?: AbortSignal
  ): Promise<VideoGuide[]> =>
    fetchVideos(platform === "all" ? undefined : { platform }, signal),

  getChannels: (signal?: AbortSignal): Promise<CreatorChannels> =>
    fetchChannels(undefined, signal),
};
