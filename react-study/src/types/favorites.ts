// localStorageに保存するお気に入りアイテムの型

export interface FavoriteItem {
  imageId: string;
  imageUrl: string;
  breedName: string; // 'N/A' を含む
}

