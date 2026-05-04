import {
  favoritesRepository,
  type FavoritesRepository,
} from "@cracker_news/api/core/favorites/repositories/favorites.repository";
import { tryCatch } from "@cracker_news/utils/trycatch";

export class IsFavoriteUseCase {
  constructor(
    private readonly _favoritesRepository: FavoritesRepository,
  ) {}

  public async execute(deviceId: string, storyId: number) {
    const [isFavorite, error] = await tryCatch(
      this._favoritesRepository.isFavorite(deviceId, storyId),
    );
    if (error) throw error;

    return { isFavorite };
  }
}

export const isFavoriteUseCase = new IsFavoriteUseCase(favoritesRepository);
