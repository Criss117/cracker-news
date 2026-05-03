import { useMemo } from "react";

import { useFindTopStories } from "@/hooks/use-find-stories";
import {
  DefaultNewsScreen,
  DefaultNewsScreenSkeleton,
} from "@/presentation/components/default-news-screen";

export function TopNewsScreen() {
  const {
    data,
    isFetchingNextPage,
    hasNextPage,
    isRefetching,
    refetch,
    fetchNextPage,
  } = useFindTopStories();

  const flatItems = useMemo(() => data.pages.flatMap((p) => p.items), [data]);

  return (
    <DefaultNewsScreen
      items={flatItems}
      hasNextPage={hasNextPage}
      isRefetching={isRefetching}
      isFetchingNextPage={isFetchingNextPage}
      refetch={refetch}
      fetchNextPage={fetchNextPage}
    />
  );
}

export function TopNewsScreenSkeleton() {
  return <DefaultNewsScreenSkeleton />;
}
