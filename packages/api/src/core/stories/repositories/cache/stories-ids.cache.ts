import type { Redis } from "@upstash/redis";
import { redis } from "@cracker_news/api/utils/redis.config";

export class StoriesIdsCache {
  private readonly _cache: Redis;
  private static readonly STORIES_TTL = 3600;

  constructor(cache: Redis) {
    this._cache = cache;
  }

  public static BuildStoryIdsKey(type: string, deviceId: string) {
    return `stories:${type}:${deviceId}`;
  }

  public async getStoriesIds(
    type: string,
    deviceId: string,
  ): Promise<number[]> {
    return this._cache.lrange<number>(
      StoriesIdsCache.BuildStoryIdsKey(type, deviceId),
      0,
      -1,
    );
  }

  public async setStoriesIds(
    type: string,
    deviceId: string,
    ids: number[],
  ): Promise<void> {
    const key = StoriesIdsCache.BuildStoryIdsKey(type, deviceId);
    await this._cache
      .pipeline()
      .del(key)
      .rpush(key, ...ids)
      .expire(key, StoriesIdsCache.STORIES_TTL)
      .exec();
  }
}

export const storiesIdsCache = new StoriesIdsCache(redis);
