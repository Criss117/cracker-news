import {
  algoliaRepository,
  type AlgoliaRepository,
} from "@cracker_news/api/core/comments/repositories/algolia.repository";

class FindCommentsUseCase {
  constructor(private readonly _algoliaRepository: AlgoliaRepository) {}

  public async execute(storyId: number) {
    const [data, error] = await this._algoliaRepository.getComments(storyId);

    if (error) throw error;

    return data;
  }
}

export const findCommentsUseCase = new FindCommentsUseCase(algoliaRepository);
