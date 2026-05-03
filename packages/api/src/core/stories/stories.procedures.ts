import z from "zod";

import { authedProcedure } from "@api/index";
import { findAllStoriesUseCase } from "./usecases/find-all-stories.usecase";
import { findStoryUseCase } from "./usecases/find-story.usecase";

export const storiesProcedures = {
  findStories: authedProcedure({
    method: "GET",
  })
    .input(z.object({ page: z.coerce.number<number>().optional().default(1) }))
    .handler(({ input }) =>
      findAllStoriesUseCase.execute({
        page: input.page,
      }),
    ),

  findStory: authedProcedure({
    method: "GET",
  })
    .input(z.object({ id: z.coerce.number<number>() }))
    .handler(({ input }) => findStoryUseCase.execute(input.id)),
};
