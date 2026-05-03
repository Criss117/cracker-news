export type StoryType = "job" | "story" | "comment" | "poll" | "pollopt";

export interface StorySummary {
  id: number;
  deleted?: boolean;
  type?: StoryType;
  by?: string;
  time?: number;
  text?: string;
  dead?: boolean;
  poll?: number;
  url?: string;
  score?: number;
  title?: string;
  descendants?: number;
  totalComments: number;
}
