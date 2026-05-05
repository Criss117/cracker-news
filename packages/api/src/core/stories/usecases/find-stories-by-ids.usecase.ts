import {
  hackerNewsRepository,
  type HackerNewsRepository,
} from "@cracker_news/api/core/stories/repositories/hacker-news.repository";
import { tryCatch } from "@cracker_news/utils/trycatch";
import {
  storiesCache,
  type StoriesCache,
} from "../repositories/cache/stories.cache";

export class FindStoriesByIdsUseCase {
  constructor(
    private readonly _hackerNewsRepository: HackerNewsRepository,
    private readonly _storiesCache: StoriesCache,
  ) {}

  public async execute(ids: number[]) {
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
}

export const findStoriesByIdsUseCase = new FindStoriesByIdsUseCase(
  hackerNewsRepository,
  storiesCache,
);
