import { z } from "zod";

import { findAllStoriesUseCase } from "@cracker_news/api/core/stories/usecases/find-all-stories.usecase";
import { findStoryUseCase } from "@cracker_news/api/core/stories/usecases/find-story.usecase";
import { authedProcedure } from "@cracker_news/api/config";
import { findStoriesDto } from "./dtos/find-stories.dto";

export const storiesProcedures = {
  findStories: authedProcedure
    .input(findStoriesDto)
    .handler(({ input, context }) =>
      findAllStoriesUseCase.execute(context.deviceId, input),
    ),

  findStory: authedProcedure
    .input(z.object({ id: z.coerce.number<number>() }))
    .handler(({ input }) => findStoryUseCase.execute(input.id)),
};
