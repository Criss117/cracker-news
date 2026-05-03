import { HackerNewsStory } from "@cracker_news/utils/types/hacker-news-types";
import z from "zod";

export const findStoriesDto = z.object({
  page: z.coerce.number<number>().optional().default(1),
  type: z.enum(HackerNewsStory).optional().default(HackerNewsStory.TOP),
});

export type FindStoriesDto = z.infer<typeof findStoriesDto>;
