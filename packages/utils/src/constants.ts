export const TIME = {
  ON_MS: {
    MS: 1,
    SECOND: 1000,
    MINUTE: 60 * 1000,
    HOUR: 60 * 60 * 1000,
    DAY: 24 * 60 * 60 * 1000,
  },
  ON_SECONDS: {
    MS: 1000,
    SECOND: 1,
    MINUTE: 60,
    HOUR: 60 * 60,
    DAY: 24 * 60 * 60,
  },
} as const;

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
