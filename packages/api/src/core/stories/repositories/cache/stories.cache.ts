import type { Redis } from "@upstash/redis";
import { redis } from "@cracker_news/api/utils/redis.config";
import type { StorySummary } from "@cracker_news/api/core/stories/entities/story.entity";

export class StoriesCache {
  private readonly _cache: Redis;
  private static readonly SUMMARIES_TTL = 1800;
  private static readonly SUMMARIES_KEY = "stories:summary";

  constructor(cache: Redis) {
    this._cache = cache;
  }

  public static BuildStoryIdsKey(id: number) {
    return `stories:${id}`;
  }

  public async setStory(story: StorySummary) {
    const key = StoriesCache.BuildStoryIdsKey(story.id);

    await this._cache.hset(key, {
      ...story,
    });
  }

  public async setStories(story: StorySummary[]) {
    if (!story.length) return;

    const fields = Object.fromEntries(
      story.map((s) => [String(s.id), { ...s }]),
    );

    await this._cache
      .pipeline()
      .hset(StoriesCache.SUMMARIES_KEY, fields)
      .expire(StoriesCache.SUMMARIES_KEY, StoriesCache.SUMMARIES_TTL)
      .exec();
  }

  public async getStory(id: number) {
    return this._cache.hget<StorySummary>(
      StoriesCache.SUMMARIES_KEY,
      String(id),
    );
  }

  public async getStories(ids: number[]) {
    if (!ids.length) return [];

    const raws = await this._cache.hmget<Record<string, StorySummary>>(
      StoriesCache.SUMMARIES_KEY,
      ...ids.map(String),
    );

    if (!raws) return [];

    return Object.values(raws).filter(Boolean);
  }
}

export const storiesCache = new StoriesCache(redis);
