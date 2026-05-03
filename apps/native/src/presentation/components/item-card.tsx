import { useRouter } from "expo-router";
import { Card, Chip, PressableFeedback, Skeleton } from "heroui-native";
import { memo, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { NEWS_CARD_HEIGHT } from "@/lib/contansts";
import { formatDate } from "@/lib/utils";
import { Text } from "@/presentation/components/text";
import { MaterialIcons } from "@/presentation/components/whit-uniwind";
import { StorySummary } from "@/hooks/use-find-stories";

interface Props {
  item: StorySummary;
}

export const ItemCard = memo(function ItemCard({ item }: Props) {
  const { t } = useTranslation();
  const router = useRouter();

  const handlePress = useCallback(() => {
    router.push({
      pathname: "/[itemid]",
      params: { itemid: item.id },
    });
  }, [item.id, router]);

  return (
    <PressableFeedback onPress={handlePress}>
      <Card
        className="flex flex-row gap-x-2"
        style={{ height: NEWS_CARD_HEIGHT }}
      >
        <View className="bg-accent/20 w-8 h-12 flex items-center justify-center rounded-md">
          <MaterialIcons
            name="arrow-drop-up"
            className="text-accent"
            size={18}
          />
          <Text className="text-accent text-sm">{item.score}</Text>
        </View>

        <View className="flex-1">
          <Card.Header className="flex flex-row">
            <View className="flex-1">
              <View className="flex flex-row items-center gap-x-2">
                <Card.Description>{item.by}</Card.Description>
                <Chip className="rounded-full" size="sm" variant="soft">
                  {item.type}
                </Chip>
              </View>
              <Card.Title className="line-clamp-2">{item.title}</Card.Title>

              <Card.Description className="text-sm">
                {formatDate(item.time || 0)}
              </Card.Description>

              <Card.Description className="text-sm">
                {item.totalComments || 0} {t("common.comments")}
              </Card.Description>
            </View>

            {/* <FavoriteButton
              itemId={item.id}
              isFavorite={item.isFavorite ?? false}
            /> */}
          </Card.Header>
        </View>
      </Card>
    </PressableFeedback>
  );
});

export function ItemCardSkeleton() {
  return (
    <Card
      className="flex flex-row gap-x-2"
      style={{ height: NEWS_CARD_HEIGHT }}
    >
      <View className="bg-accent/20 w-8 h-12 flex items-center justify-center rounded-md">
        <View className="size-4 flex items-center justify-center">
          <MaterialIcons
            name="arrow-drop-up"
            className="text-accent"
            size={18}
          />
        </View>
        <Text className="text-accent text-sm">...</Text>
      </View>
      <View className="flex-1">
        <Card.Header className="flex flex-row">
          <View className="flex-1 flex gap-y-1">
            <Skeleton className="w-1/2 h-4 rounded-xl" />
            <Skeleton className="w-full h-5 rounded-xl" />
            <Skeleton className="w-full h-5 rounded-xl" />
            <Skeleton className="w-2/3 h-3 rounded-xl" />
          </View>
          <View>
            <PressableFeedback
              isDisabled
              className="size-8 flex items-center justify-center"
            >
              <MaterialIcons
                name="star-outline"
                size={30}
                className="text-muted"
              />
            </PressableFeedback>
          </View>
        </Card.Header>
      </View>
    </Card>
  );
}
