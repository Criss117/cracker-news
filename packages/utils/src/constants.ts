export const MILISECOND = 1;
export const SECOND = 1000 * MILISECOND;
export const MINUTE = 60 * SECOND;
export const HOUR = 60 * MINUTE;
export const DAY = 24 * HOUR;

export const MAX_CACHE_TTL = 20 * MINUTE;
export const MAX_FETCH_SIZE = 20;
export const DEFAULT_LIMIT = 20;

export const HACKER_NEWS_STORY = {
  TOP: "top",
  NEW: "new",
  BEST: "best",
  ASK: "ask",
  SHOW: "show",
  JOB: "job",
} as const;

export type HackerNewsStory =
  (typeof HACKER_NEWS_STORY)[keyof typeof HACKER_NEWS_STORY];
