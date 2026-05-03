import { FlashList } from "@shopify/flash-list";
import { RefreshControl, View } from "react-native";

import { NEWS_CARD_HEIGHT } from "@/lib/contansts";
import { ItemCard, ItemCardSkeleton } from "./item-card";
import { StorySummary } from "@/hooks/use-find-stories";

interface Props {
  items: StorySummary[];
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  isRefetching: boolean;
  fetchNextPage: () => void;
  refetch: () => void;
}

function ItemCardItemsSkeleton() {
  return (
    <View className="flex gap-y-5 mt-5">
      {Array.from({ length: 10 }).map((_, i) => (
        <ItemCardSkeleton key={i} />
      ))}
    </View>
  );
}

export function DefaultNewsScreen({
  items,
  isFetchingNextPage,
  hasNextPage,
  isRefetching,
  fetchNextPage,
  refetch,
}: Props) {
  return (
    <View className="mx-2 flex gap-y-5 flex-1">
      <FlashList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ItemCard item={item} />}
        ItemSeparatorComponent={() => <View className="h-5" />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40, marginTop: 8 }}
        drawDistance={250}
        onEndReachedThreshold={0.5}
        overrideItemLayout={(layout) => {
          layout.span = NEWS_CARD_HEIGHT;
        }}
        onEndReached={() => {
          if (!isFetchingNextPage && hasNextPage) {
            fetchNextPage();
          }
        }}
        ListFooterComponent={
          isFetchingNextPage ? <ItemCardItemsSkeleton /> : null
        }
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            tintColor="accent"
          />
        }
      />
    </View>
  );
}

export function DefaultNewsScreenSkeleton() {
  const skeletonList = Array.from({ length: 10 }).map((_, i) => i);

  return (
    <View className="mx-2 flex gap-y-5 flex-1">
      <FlashList
        data={skeletonList}
        keyExtractor={(item) => item.toString()}
        renderItem={() => <ItemCardSkeleton />}
        ItemSeparatorComponent={() => <View className="h-5" />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40, marginTop: 8 }}
        drawDistance={250}
        onEndReachedThreshold={0.5}
        overrideItemLayout={(layout) => {
          layout.span = NEWS_CARD_HEIGHT;
        }}
      />
    </View>
  );
}
