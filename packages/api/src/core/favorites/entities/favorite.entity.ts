export interface Favorite {
  id: number;
  deviceId: string;
  storyId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface FavoriteItem {
  storyId: number;
  createdAt: Date;
}
