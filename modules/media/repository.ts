import { apiGet, hasRemoteApi } from "@/lib/api-client";
import { videoGuides } from "@/modules/media/data";
import { videoListSchema } from "@/modules/media/schema";
import type { VideoGuide, VideoPlatform } from "@/modules/media/types";

export const mediaRepository = {
  async getVideos(platform: "all" | VideoPlatform = "all"): Promise<VideoGuide[]> {
    if (hasRemoteApi) {
      const params = platform === "all" ? undefined : { platform };
      return apiGet("/videos", videoListSchema, { params });
    }
    const items =
      platform === "all"
        ? videoGuides
        : videoGuides.filter((v) => v.platform === platform);
    return videoListSchema.parse(items);
  },
};
