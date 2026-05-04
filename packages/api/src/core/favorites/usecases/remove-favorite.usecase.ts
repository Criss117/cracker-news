import {
  favoritesRepository,
  type FavoritesRepository,
} from "@cracker_news/api/core/favorites/repositories/favorites.repository";
import { tryCatch } from "@cracker_news/utils/trycatch";

export class RemoveFavoriteUseCase {
  constructor(
    private readonly _favoritesRepository: FavoritesRepository,
  ) {}

  public async execute(deviceId: string, storyId: number) {
    const [removed, error] = await tryCatch(
      this._favoritesRepository.removeFavorite(deviceId, storyId),
    );
    if (error) throw error;

    return { removed };
  }
}

export const removeFavoriteUseCase = new RemoveFavoriteUseCase(
  favoritesRepository,
);
