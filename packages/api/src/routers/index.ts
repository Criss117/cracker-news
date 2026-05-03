import type { RouterClient } from "@orpc/server";

import { storiesProcedures } from "@api/core/stories/stories.procedures";
import { commentsProcedures } from "@api/core/comments/comments.procedure";

export const appRouter = {
  stories: storiesProcedures,
  comments: commentsProcedures,
};
export type AppRouter = typeof appRouter;
export type AppRouterClient = RouterClient<typeof appRouter>;
