import {
  favoritesRepository,
  type FavoritesRepository,
} from "@cracker_news/api/core/favorites/repositories/favorites.repository";
import { tryCatch } from "@cracker_news/utils/trycatch";

export class ListFavoritesUseCase {
  constructor(
    private readonly _favoritesRepository: FavoritesRepository,
  ) {}

  public async execute(deviceId: string) {
    const [favorites, error] = await tryCatch(
      this._favoritesRepository.listFavorites(deviceId),
    );
    if (error) throw error;

    return favorites;
  }
}

export const listFavoritesUseCase = new ListFavoritesUseCase(
  favoritesRepository,
);
