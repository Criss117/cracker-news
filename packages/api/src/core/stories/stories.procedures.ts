import { z } from "zod";

import { findAllStoriesUseCase } from "@cracker_news/api/core/stories/usecases/find-all-stories.usecase";
import { findStoryUseCase } from "@cracker_news/api/core/stories/usecases/find-story.usecase";
import { authedProcedure } from "@cracker_news/api/config";

export const storiesProcedures = {
  findStories: authedProcedure
    .input(z.object({ page: z.coerce.number<number>().optional().default(1) }))
    .handler(({ input }) =>
      findAllStoriesUseCase.execute({
        page: input.page,
      }),
    ),

  findStory: authedProcedure
    .input(z.object({ id: z.coerce.number<number>() }))
    .handler(({ input }) => findStoryUseCase.execute(input.id)),
};
