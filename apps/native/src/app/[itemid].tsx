import { Text } from "@/presentation/components/text";
import {
  ItemScreen,
  ItemScreenSkeleton,
} from "@/presentation/screens/item.screen";
import { useLocalSearchParams } from "expo-router";
import { Suspense } from "react";

export default function ItemId() {
  const { itemid } = useLocalSearchParams<{
    itemid: string;
  }>();

  const numberId = Number(itemid);

  if (isNaN(numberId)) {
    return <Text>Invalid itemid</Text>;
  }

  return (
    <Suspense fallback={<ItemScreenSkeleton />}>
      <ItemScreen itemid={numberId} />
    </Suspense>
  );
}
