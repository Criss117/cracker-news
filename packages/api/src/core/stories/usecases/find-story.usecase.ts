import {
  hackerNewsRepository,
  type HackerNewsRepository,
} from "@cracker_news/api/core/stories/repositories/hacker-news.repository";
import {
  storiesCache,
  type StoriesCache,
} from "@cracker_news/api/core/stories/repositories/cache/stories.cache";
import { tryCatch } from "@cracker_news/utils/src/trycatch";

export class FindStoryUseCase {
  constructor(
    private readonly _hackerNewsRepository: HackerNewsRepository,
    private readonly _storiesCache: StoriesCache,
  ) {}

  public async execute(storyId: number) {
    const [cached] = await tryCatch(this._storiesCache.getStory(storyId));

    if (cached) return cached;

    const [data, error] = await this._hackerNewsRepository.getStory(storyId);

    if (error) throw error;

    return data;
  }
}

export const findStoryUseCase = new FindStoryUseCase(
  hackerNewsRepository,
  storiesCache,
);
