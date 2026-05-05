import {
  useMutation,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";

import { orpc } from "@/integrations/orpc";

export function useFavorites() {
  return useSuspenseQuery(orpc.favorites.listFavorites.queryOptions());
}

export function useMutateFavorites() {
  const queryClient = useQueryClient();

  const add = useMutation(
    orpc.favorites.addFavorite.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries(
          orpc.favorites.listFavorites.queryOptions(),
        );
      },
    }),
  );

  const remove = useMutation(
    orpc.favorites.removeFavorite.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries(
          orpc.favorites.listFavorites.queryOptions(),
        );
      },
    }),
  );

  return { add, remove };
}
