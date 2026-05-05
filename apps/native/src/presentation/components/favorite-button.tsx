import { useMemo } from "react";
import { PressableFeedback, useThemeColor } from "heroui-native";

import { useFavorites, useMutateFavorites } from "@/hooks/use-favorites";
import { MaterialIcons } from "./whit-uniwind";

interface Props {
  itemId: number;
}

export function FavoriteButton({ itemId }: Props) {
  const { data } = useFavorites();
  const { add, remove } = useMutateFavorites();
  const [accent] = useThemeColor(["accent"]);

  const isFav = useMemo(
    () => data?.some((item) => item.id === itemId) ?? false,
    [data, itemId],
  );

  const isPending = add.isPending || remove.isPending;

  const toggleFavorite = () => {
    if (!isFav) {
      add.mutate({
        storyId: itemId,
      });
    } else {
      remove.mutate({
        storyId: itemId,
      });
    }
  };

  return (
    <PressableFeedback
      onPress={(e) => {
        e.stopPropagation();
        toggleFavorite();
      }}
      isDisabled={isPending}
      className="size-8 flex items-center justify-center"
    >
      <MaterialIcons
        name={isFav ? "star" : "star-outline"}
        size={30}
        color={isFav ? accent : undefined}
        className="dark:text-white"
        disabled={isPending}
      />
    </PressableFeedback>
  );
}
