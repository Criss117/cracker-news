import {
  favoritesRepository,
  type FavoritesRepository,
} from "@cracker_news/api/core/favorites/repositories/favorites.repository";
import { tryCatch } from "@cracker_news/utils/trycatch";
import {
  findStoriesByIdsUseCase,
  type FindStoriesByIdsUseCase,
} from "@cracker_news/api/core/stories/usecases/find-stories-by-ids.usecase";

export class ListFavoritesUseCase {
  constructor(
    private readonly _favoritesRepository: FavoritesRepository,
    private readonly _findStoriesByIdsUseCase: FindStoriesByIdsUseCase,
  ) {}

  public async execute(deviceId: string) {
    const [favorites, error] = await tryCatch(
      this._favoritesRepository.listFavorites(deviceId),
    );

    if (error) throw error;

    if (favorites.length === 0) return [];

    const [stories, errorStories] = await tryCatch(
      this._findStoriesByIdsUseCase.execute(favorites),
    );

    if (errorStories) throw errorStories;

    return stories;
  }
}

export const listFavoritesUseCase = new ListFavoritesUseCase(
  favoritesRepository,
  findStoriesByIdsUseCase,
);
