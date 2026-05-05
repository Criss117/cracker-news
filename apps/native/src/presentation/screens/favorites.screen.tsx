import {
  DefaultNewsScreen,
  DefaultNewsScreenSkeleton,
} from "@/presentation/components/default-news-screen";
import { useFavorites } from "@/hooks/use-favorites";

export function FavoritesScreen() {
  const { data, refetch, isRefetching } = useFavorites();

  return (
    <DefaultNewsScreen
      items={data}
      fetchNextPage={() => {}}
      isFetchingNextPage={false}
      hasNextPage={false}
      refetch={refetch}
      isRefetching={isRefetching}
    />
  );
}

export function FavoritesScreenSkeleton() {
  return <DefaultNewsScreenSkeleton />;
}
