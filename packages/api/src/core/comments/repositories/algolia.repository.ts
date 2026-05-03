import { tryCatch } from "@cracker_news/utils/trycatch";
import type { AlgoliaItem } from "@cracker_news/utils/types/algolia-item.entity";
import { toComment } from "@cracker_news/api/core/comments/repositories/mappers/comment.mapper";

export class AlgoliaRepository {
  private readonly _algoliaApiUrl = "https://hn.algolia.com/api/v1";

  public async getComments(id: number) {
    return tryCatch(async () => {
      const result = await fetch(`${this._algoliaApiUrl}/items/${id}`).then(
        (res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status} for item ${id}`);

          return res.json() as Promise<AlgoliaItem>;
        },
      );

      return toComment(result);
    });
  }
}

export const algoliaRepository = new AlgoliaRepository();
