import { PressableFeedback, useThemeColor } from "heroui-native";

import { useFavorites } from "@/hooks/use-favorites";
import { MaterialIcons } from "./whit-uniwind";

interface Props {
  itemId: number;
  isFavorite: boolean;
}

export function FavoriteButton({ itemId, isFavorite }: Props) {
  const { addFavorite, removeFavorite } = useFavorites();
  const [accent] = useThemeColor(["accent"]);

  const isPending = addFavorite.isPending || removeFavorite.isPending;

  const toggleFavorite = () => {
    if (isFavorite) {
      removeFavorite.mutate(itemId);
    } else {
      addFavorite.mutate(itemId);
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
        name={isFavorite ? "star" : "star-outline"}
        size={30}
        color={isFavorite ? accent : undefined}
        className="dark:text-white"
        disabled={isPending}
      />
    </PressableFeedback>
  );
}
