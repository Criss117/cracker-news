import { DEFAULT_LIMIT } from "@cracker_news/utils/constants";
import {
  hackerNewsRepository,
  type HackerNewsRepository,
} from "@cracker_news/api/core/stories/repositories/hacker-news.repository";
import type { FindStoriesDto } from "../dtos/find-stories.dto";
import { tryCatch } from "@cracker_news/utils/trycatch";
import {
  storiesIdsCache,
  type StoriesIdsCache,
} from "../repositories/cache/stories-ids.cache";
import {
  storiesCache,
  type StoriesCache,
} from "../repositories/cache/stories.cache";

export class FindAllStoriesUseCase {
  constructor(
    private readonly _hackerNewsRepository: HackerNewsRepository,
    private readonly _storiesIdsCache: StoriesIdsCache,
    private readonly _storiesCache: StoriesCache,
  ) {}

  public async execute(deviceId: string, options: FindStoriesDto) {
    const storyIds = await this.getStoriesIds(deviceId, options.type);

    const start = (options.page - 1) * DEFAULT_LIMIT;
    const end = start + DEFAULT_LIMIT;
    const hasMore = storyIds.length > end;

    const pageIds = storyIds.slice(start, end);

    const stories = await this.getStories(pageIds);

    return {
      items: stories,
      hasMore,
      totalItems: storyIds.length,
      nextPage: hasMore ? options.page + 1 : null,
      totalPages: Math.ceil(storyIds.length / DEFAULT_LIMIT),
      itemsPerPage: DEFAULT_LIMIT,
    };
  }

  private async getStories(ids: number[]) {
    const [cached] = await tryCatch(this._storiesCache.getStories(ids));

    if (cached && cached.length > 0 && cached.length === ids.length) {
      return cached;
    }

    const [stories, errorStories] =
      await this._hackerNewsRepository.getStories(ids);

    if (errorStories) throw errorStories;

    this._storiesCache.setStories(stories);

    return stories;
  }

  private async getStoriesIds(deviceId: string, type: FindStoriesDto["type"]) {
    const [cachedIds] = await tryCatch(
      this._storiesIdsCache.getStoriesIds(deviceId, type),
    );

    if (cachedIds && cachedIds.length > 0) {
      return cachedIds;
    }

    const [ids, errorIds] = await this._hackerNewsRepository.getStoryIds(type);

    if (errorIds) throw errorIds;

    await this._storiesIdsCache.setStoriesIds(deviceId, type, ids);

    return ids;
  }
}

export const findAllStoriesUseCase = new FindAllStoriesUseCase(
  hackerNewsRepository,
  storiesIdsCache,
  storiesCache,
);
