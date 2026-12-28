import { z } from "zod";

export const bookmarkResponseSchema = z.object({
  ok: z.boolean(),
  id: z.string(),
  saved: z.boolean(),
});

export const actionAckSchema = z.object({
  ok: z.boolean(),
  message: z.string().optional(),
  timestamp: z.string().optional(),
});

export type BookmarkResponse = z.infer<typeof bookmarkResponseSchema>;
export type ActionAckResponse = z.infer<typeof actionAckSchema>;
