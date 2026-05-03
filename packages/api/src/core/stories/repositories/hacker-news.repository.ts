import { MAX_FETCH_SIZE } from "@cracker_news/utils/constants";
import { resultFactory, tryCatch } from "@cracker_news/utils/trycatch";
import pLimit from "p-limit";

import type { HackerNewsItem } from "./entities/hacker-news-item.entity";
import { toStorySummary } from "./mappers/story.mapper";

const limitConcurrency = pLimit(5);

export const HackerNewsStory = {
  TOP: "top",
  NEW: "new",
  BEST: "best",
  ASK: "ask",
  SHOW: "show",
  JOB: "job",
} as const;

export type HackerNewsStoryType =
  (typeof HackerNewsStory)[keyof typeof HackerNewsStory];

export class HackerNewsRepository {
  private readonly _hackerNewsApiUrl = "https://hacker-news.firebaseio.com/v0";

  public async getStories(ids: number[]) {
    if (ids.length === 0) return resultFactory.failure(new Error("No ids"));
    if (ids.length > MAX_FETCH_SIZE)
      return resultFactory.failure(new Error("Too many ids"));

    const promises = ids.map((id) =>
      limitConcurrency(async () => this.getStory(id)),
    );

    return tryCatch(Promise.all(promises));
  }

  public async getStory(id: number) {
    return tryCatch(async () => {
      const res = await fetch(`${this._hackerNewsApiUrl}/item/${id}.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status} for item ${id}`);
      const hackerNewsItem = await (res.json() as Promise<HackerNewsItem>);
      return toStorySummary(hackerNewsItem);
    });
  }

  public getStoryIds(type: HackerNewsStoryType) {
    return tryCatch(
      fetch(`${this._hackerNewsApiUrl}/${type}stories.json`).then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<number[]>;
      }),
    );
  }
}

export const hackerNewsRepository = new HackerNewsRepository();
