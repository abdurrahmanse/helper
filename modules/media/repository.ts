import { API_ENDPOINTS } from "@/config/endpoints";
import { apiGet, hasRemoteApi } from "@/lib/api-client";
import { creatorChannels, videoGuides } from "@/modules/media/data";
import {
  creatorChannelsSchema,
  videoListSchema,
  type CreatorChannels,
} from "@/modules/media/schema";
import type { VideoGuide, VideoPlatform } from "@/modules/media/types";

export const mediaRepository = {
  async getVideos(platform: "all" | VideoPlatform = "all"): Promise<VideoGuide[]> {
    if (hasRemoteApi) {
      const params = platform === "all" ? undefined : { platform };
      return apiGet(API_ENDPOINTS.media.videos, videoListSchema, { params });
    }
    const items =
      platform === "all"
        ? videoGuides
        : videoGuides.filter((v) => v.platform === platform);
    return videoListSchema.parse(items);
  },

  async getChannels(): Promise<CreatorChannels> {
    if (hasRemoteApi) {
      return apiGet(API_ENDPOINTS.media.channels, creatorChannelsSchema);
    }
    return creatorChannelsSchema.parse(creatorChannels);
  },
};
