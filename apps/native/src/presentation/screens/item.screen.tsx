import { Stack } from "expo-router";
import { Suspense } from "react";
import { View } from "react-native";

import { useFindStory } from "@/hooks/use-find-stories";
import {
  CommentsSection,
  CommentsSectionSkeleton,
} from "@/presentation/sections/comments.section";
import { ItemDetailSection } from "@/presentation/sections/item-detail.section";

interface Props {
  itemid: number;
}

export function ItemScreen({ itemid }: Props) {
  const { data, refetch, isRefetching } = useFindStory(itemid);

  return (
    <>
      <Stack.Screen
        options={{
          title: data.title,
        }}
      />
      <View className="mx-2 flex-1">
        <Suspense
          fallback={
            <CommentsSectionSkeleton
              itemid={itemid}
              listHeader={<ItemDetailSection item={data} />}
            />
          }
        >
          <CommentsSection
            itemid={itemid}
            listHeader={<ItemDetailSection item={data} />}
            isRefetchingDetail={isRefetching}
            refetchDetail={refetch}
          />
        </Suspense>
      </View>
    </>
  );
}

export function ItemScreenSkeleton() {
  return null;
}
