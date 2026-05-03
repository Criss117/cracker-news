import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "../contansts";

export class FavoritesStore {
  async getFavorites(): Promise<number[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITES);

      if (!data) return [];

      const parsed = JSON.parse(data) as string[];

      if (!Array.isArray(parsed)) return [];

      return parsed.map((id) => parseInt(id, 10));
    } catch (error) {
      console.error("[FavoritesStore] getFavorites error:", error);

      return [];
    }
  }

  async isFavorite(id: number): Promise<boolean> {
    const favorites = await this.getFavorites();

    return favorites.includes(id);
  }

  async addFavorite(id: number): Promise<void> {
    try {
      const favorites = await this.getFavorites();

      if (!favorites.includes(id)) {
        favorites.push(id);
        await AsyncStorage.setItem(
          STORAGE_KEYS.FAVORITES,
          JSON.stringify(favorites),
        );
      }
    } catch (error) {
      console.error("[FavoritesStore] addFavorite error:", error);

      throw error;
    }
  }

  async removeFavorite(id: number): Promise<void> {
    try {
      const favorites = await this.getFavorites();
      const filtered = favorites.filter((favId) => favId !== id);

      await AsyncStorage.setItem(
        STORAGE_KEYS.FAVORITES,
        JSON.stringify(filtered),
      );
    } catch (error) {
      console.error("[FavoritesStore] removeFavorite error:", error);

      throw error;
    }
  }

  async clearFavorites() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.FAVORITES);
    } catch (error) {
      console.error("[FavoritesStore] clearFavorites error:", error);

      throw error;
    }
  }
}

export const favoritesStore = new FavoritesStore();
