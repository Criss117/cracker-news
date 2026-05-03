import { useSuspenseQuery } from "@tanstack/react-query";

import { orpc } from "@/integrations/orpc";

export type StoryComment = Awaited<
  ReturnType<typeof orpc.comments.findComments.call>
>;

export function findCommentsQueryOptions(id: number) {
  return orpc.comments.findComments.queryOptions({
    input: {
      id,
    },
  });
}

export function useFindComments(id: number) {
  return useSuspenseQuery(findCommentsQueryOptions(id));
}
