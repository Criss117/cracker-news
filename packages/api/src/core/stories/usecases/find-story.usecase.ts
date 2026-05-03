import {
  hackerNewsRepository,
  type HackerNewsRepository,
} from "@cracker_news/api/core/stories/repositories/hacker-news.repository";

export class FindStoryUseCase {
  constructor(private readonly _hackerNewsRepository: HackerNewsRepository) {}

  public async execute(storyId: number) {
    const [data, error] = await this._hackerNewsRepository.getStory(storyId);

    if (error) throw error;

    return data;
  }
}

export const findStoryUseCase = new FindStoryUseCase(hackerNewsRepository);
