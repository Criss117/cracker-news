import { useMemo } from "react";

import { useFindAskStories } from "@/hooks/use-find-stories";
import {
  DefaultNewsScreen,
  DefaultNewsScreenSkeleton,
} from "@/presentation/components/default-news-screen";

export function AsksScreen() {
  const {
    data,
    isFetchingNextPage,
    hasNextPage,
    isRefetching,
    refetch,
    fetchNextPage,
  } = useFindAskStories();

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
      isRefetching={isRefetching}
      refetch={refetch}
    />
  );
}

export function AsksScreenSkeleton() {
  return <DefaultNewsScreenSkeleton />;
}
