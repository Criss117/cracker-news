import { useMemo } from "react";

import { useFindNewStories } from "@/hooks/use-find-stories";
import {
  DefaultNewsScreen,
  DefaultNewsScreenSkeleton,
} from "@/presentation/components/default-news-screen";

export function NewNewsScreen() {
  const {
    data,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
    refetch,
    isRefetching,
  } = useFindNewStories();

  const flatItems = useMemo(
    () => data?.pages.flatMap((p) => p.items) ?? [],
    [data],
  );

  return (
    <DefaultNewsScreen
      items={flatItems}
      isFetchingNextPage={isFetchingNextPage}
      hasNextPage={hasNextPage}
      isRefetching={isRefetching}
      refetch={refetch}
      fetchNextPage={fetchNextPage}
    />
  );
}

export function NewNewsScreenSkeleton() {
  return <DefaultNewsScreenSkeleton />;
}
