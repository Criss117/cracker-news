import { db } from "@cracker_news/db";
import { devices } from "@cracker_news/db/schema/devices";
import { favorites } from "@cracker_news/db/schema/favorites";
import { tryCatch } from "@cracker_news/utils/trycatch";
import { and, desc, eq } from "drizzle-orm";
import type { FavoriteItem } from "../entities/favorite.entity";

export interface FavoritesRepository {
  upsertDevice(deviceId: string): Promise<void>;
  addFavorite(deviceId: string, storyId: number): Promise<boolean>;
  removeFavorite(deviceId: string, storyId: number): Promise<boolean>;
  listFavorites(deviceId: string): Promise<FavoriteItem[]>;
  isFavorite(deviceId: string, storyId: number): Promise<boolean>;
}

class DrizzleFavoritesRepository implements FavoritesRepository {
  public async upsertDevice(deviceId: string): Promise<void> {
    const [, error] = await tryCatch(
      db.insert(devices).values({ id: deviceId }).onConflictDoNothing(),
    );

    if (error) throw error;
  }

  public async addFavorite(
    deviceId: string,
    storyId: number,
  ): Promise<boolean> {
    const [result, error] = await tryCatch(
      db
        .insert(favorites)
        .values({ deviceId, storyId })
        .onConflictDoNothing(),
    );

    if (error) throw error;

    return result.rowsAffected > 0;
  }

  public async removeFavorite(
    deviceId: string,
    storyId: number,
  ): Promise<boolean> {
    const [result, error] = await tryCatch(
      db
        .delete(favorites)
        .where(
          and(eq(favorites.deviceId, deviceId), eq(favorites.storyId, storyId)),
        ),
    );

    if (error) throw error;

    return result.rowsAffected > 0;
  }

  public async listFavorites(deviceId: string): Promise<FavoriteItem[]> {
    const [result, error] = await tryCatch(
      db
        .select({
          storyId: favorites.storyId,
          createdAt: favorites.createdAt,
        })
        .from(favorites)
        .where(eq(favorites.deviceId, deviceId))
        .orderBy(desc(favorites.createdAt)),
    );

    if (error) throw error;

    return result;
  }

  public async isFavorite(
    deviceId: string,
    storyId: number,
  ): Promise<boolean> {
    const [result, error] = await tryCatch(
      db
        .select({ id: favorites.id })
        .from(favorites)
        .where(
          and(eq(favorites.deviceId, deviceId), eq(favorites.storyId, storyId)),
        )
        .limit(1),
    );

    if (error) throw error;

    return result.length > 0;
  }
}

export const favoritesRepository = new DrizzleFavoritesRepository();
