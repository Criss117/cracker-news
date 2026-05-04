import {
  favoritesRepository,
  type FavoritesRepository,
} from "@cracker_news/api/core/favorites/repositories/favorites.repository";
import { tryCatch } from "@cracker_news/utils/trycatch";

export class AddFavoriteUseCase {
  constructor(
    private readonly _favoritesRepository: FavoritesRepository,
  ) {}

  public async execute(deviceId: string, storyId: number) {
    const [, deviceError] = await tryCatch(
      this._favoritesRepository.upsertDevice(deviceId),
    );
    if (deviceError) throw deviceError;

    const [favorited, favError] = await tryCatch(
      this._favoritesRepository.addFavorite(deviceId, storyId),
    );
    if (favError) throw favError;

    return { favorited };
  }
}

export const addFavoriteUseCase = new AddFavoriteUseCase(favoritesRepository);
