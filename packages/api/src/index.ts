import type { RouterClient } from "@orpc/server";
import { storiesProcedures } from "@cracker_news/api/core/stories/stories.procedures";
import { commentsProcedures } from "@cracker_news/api/core/comments/comments.procedure";
import { favoritesProcedures } from "@cracker_news/api/core/favorites/favorites.procedures";

export const appRouter = {
  stories: storiesProcedures,
  comments: commentsProcedures,
  favorites: favoritesProcedures,
};

export type AppRouter = typeof appRouter;
export type AppRouterClient = RouterClient<typeof appRouter>;
