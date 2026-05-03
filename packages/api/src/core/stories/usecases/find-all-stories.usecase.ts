import { DEFAULT_LIMIT } from "@cracker_news/utils/constants";
import {
  hackerNewsRepository,
  type HackerNewsRepository,
} from "@cracker_news/api/core/stories/repositories/hacker-news.repository";
import type { FindStoriesDto } from "../dtos/find-stories.dto";

export class FindAllStoriesUseCase {
  constructor(private readonly _hackerNewsRepository: HackerNewsRepository) {}

  public async execute(options: FindStoriesDto) {
    const [storyIds, errorIds] = await this._hackerNewsRepository.getStoryIds(
      options.type,
    );

    if (errorIds) throw errorIds;

    const start = (options.page - 1) * DEFAULT_LIMIT;
    const end = start + DEFAULT_LIMIT;
    const hasMore = storyIds.length > end;

    const pageIds = storyIds.slice(start, end);

    const [stories, errorStories] =
      await this._hackerNewsRepository.getStories(pageIds);

    if (errorStories) throw errorStories;

    return {
      items: stories,
      hasMore,
      totalItems: storyIds.length,
      nextPage: hasMore ? options.page + 1 : null,
      totalPages: Math.ceil(storyIds.length / DEFAULT_LIMIT),
      itemsPerPage: DEFAULT_LIMIT,
    };
  }
}

export const findAllStoriesUseCase = new FindAllStoriesUseCase(
  hackerNewsRepository,
);
