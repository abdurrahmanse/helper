import { z } from "zod";

export const videoPlatformSchema = z.enum(["youtube", "facebook"]);

export const videoGuideSchema = z.object({
  id: z.string(),
  title: z.string(),
  platform: videoPlatformSchema,
  category: z.enum([
    "Direct Apply",
    "CV & Profile",
    "Work Visa & PR",
    "Healthcare",
    "Legal Process",
    "Manpower Guide",
  ]),
  duration: z.string(),
  viewsLabel: z.string(),
  publishedLabel: z.string(),
  thumbnail: z.string(),
  summary: z.string(),
  chapters: z.array(z.object({ time: z.string(), label: z.string() })),
  keyTakeaways: z.array(z.string()),
  externalUrl: z.string(),
  youtubeEmbedId: z.string().optional(),
});

export const videoListSchema = z.array(videoGuideSchema);

export const creatorChannelSchema = z.object({
  name: z.string(),
  handle: z.string(),
  url: z.string(),
  focus: z.string(),
});

export const creatorChannelsSchema = z.object({
  youtube: creatorChannelSchema,
  facebook: creatorChannelSchema,
});

export type CreatorChannels = z.infer<typeof creatorChannelsSchema>;
