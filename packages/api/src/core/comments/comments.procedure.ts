import z from "zod";

import { authedProcedure } from "@api/index";
import { findCommentsUseCase } from "./usecases/find-comments.usecase";

export const commentsProcedures = {
  findComments: authedProcedure({
    method: "GET",
  })
    .input(z.object({ id: z.coerce.number<number>() }))
    .handler(({ input }) => findCommentsUseCase.execute(input.id)),
};
