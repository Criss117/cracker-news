import { useMemo } from "react";

import { useFindBestStories } from "@/hooks/use-find-stories";
import {
  DefaultNewsScreen,
  DefaultNewsScreenSkeleton,
} from "@/presentation/components/default-news-screen";

export function FavoritesScreen() {
  const {
    data,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
    refetch,
    isRefetching,
  } = useFindBestStories();

  const flatItems = useMemo(
    () => data?.pages.flatMap((p) => p.items) ?? [],
    [data],
  );

  return (
    <DefaultNewsScreen
      items={flatItems}
      fetchNextPage={fetchNextPage}
      isFetchingNextPage={isFetchingNextPage}
      hasNextPage={hasNextPage}
      refetch={refetch}
      isRefetching={isRefetching}
    />
  );
}

export function FavoritesScreenSkeleton() {
  return <DefaultNewsScreenSkeleton />;
}
