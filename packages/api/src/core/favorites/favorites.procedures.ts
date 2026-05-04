import { z } from "zod";

import { authedProcedure } from "@cracker_news/api/config";
import { addFavoriteUseCase } from "@cracker_news/api/core/favorites/usecases/add-favorite.usecase";
import { isFavoriteUseCase } from "@cracker_news/api/core/favorites/usecases/is-favorite.usecase";
import { listFavoritesUseCase } from "@cracker_news/api/core/favorites/usecases/list-favorites.usecase";
import { removeFavoriteUseCase } from "@cracker_news/api/core/favorites/usecases/remove-favorite.usecase";

export const favoritesProcedures = {
  addFavorite: authedProcedure
    .input(z.object({ storyId: z.number().int().positive() }))
    .handler(({ input, context }) =>
      addFavoriteUseCase.execute(context.deviceId, input.storyId),
    ),

  removeFavorite: authedProcedure
    .input(z.object({ storyId: z.number().int().positive() }))
    .handler(({ input, context }) =>
      removeFavoriteUseCase.execute(context.deviceId, input.storyId),
    ),

  listFavorites: authedProcedure
    .input(z.object({}).optional())
    .handler(({ context }) =>
      listFavoritesUseCase.execute(context.deviceId),
    ),

  isFavorite: authedProcedure
    .input(z.object({ storyId: z.number().int().positive() }))
    .handler(({ input, context }) =>
      isFavoriteUseCase.execute(context.deviceId, input.storyId),
    ),
};
