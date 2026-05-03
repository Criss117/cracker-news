import { Suspense } from "react";

import {
  FavoritesScreen,
  FavoritesScreenSkeleton,
} from "@/presentation/screens/favorites.screen";

export default function Favorites() {
  return (
    <Suspense fallback={<FavoritesScreenSkeleton />}>
      <FavoritesScreen />
    </Suspense>
  );
}
