import z from "zod";

import { findCommentsUseCase } from "./usecases/find-comments.usecase";
import { authedProcedure } from "../../config";

export const commentsProcedures = {
  findComments: authedProcedure
    .input(z.object({ id: z.coerce.number<number>() }))
    .handler(({ input }) => findCommentsUseCase.execute(input.id)),
};
