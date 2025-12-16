import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ImageSearchItem, ImageDetail } from '../types/dog';
import { FavoriteItem } from '../types/favorites';
import { dogApi } from '../api/dogApi';

interface DogGalleryContextType {
  images: ImageSearchItem[];
  imageByIdCache: Record<string, ImageDetail>;
  favorites: FavoriteItem[];
  loading: boolean;
  error: string | null;
  fetchImages: () => Promise<void>;
  fetchImageDetail: (id: string) => Promise<ImageDetail>;
  fetchAnotherImageSameBreed: (
    breedId: number,
    excludeImageId?: string
  ) => Promise<ImageSearchItem | null>;
  toggleFavorite: (item: ImageSearchItem | ImageDetail) => void;
  isFavorite: (imageId: string) => boolean;
}

const DogGalleryContext = createContext<DogGalleryContextType | undefined>(undefined);

const STORAGE_KEY = 'dog-gallery:favorites';

// localStorageからお気に入りを読み込み
const loadFavoritesFromStorage = (): FavoriteItem[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('Failed to load favorites from localStorage:', error);
    return [];
  }
};

// localStorageにお気に入りを保存
const saveFavoritesToStorage = (favorites: FavoriteItem[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch (error) {
    console.error('Failed to save favorites to localStorage:', error);
  }
};

// ImageSearchItemまたはImageDetailからFavoriteItemを作成
const createFavoriteItem = (item: ImageSearchItem | ImageDetail): FavoriteItem => {
  const breedName = item.breeds && item.breeds.length > 0 
    ? item.breeds[0].name 
    : 'N/A';
  
  return {
    imageId: item.id,
    imageUrl: item.url,
    breedName,
  };
};

// 犬種名を取得（N/A対応）
const getBreedName = (item: ImageSearchItem | ImageDetail): string => {
  if (item.breeds && item.breeds.length > 0 && item.breeds[0].name) {
    return item.breeds[0].name;
  }
  return 'N/A';
};

export const useDogGallery = () => {
  const context = useContext(DogGalleryContext);
  if (!context) {
    throw new Error('useDogGallery must be used within a DogGalleryProvider');
  }
  return context;
};

interface DogGalleryProviderProps {
  children: ReactNode;
}

export const DogGalleryProvider: React.FC<DogGalleryProviderProps> = ({ children }) => {
  const [images, setImages] = useState<ImageSearchItem[]>([]);
  const [imageByIdCache, setImageByIdCache] = useState<Record<string, ImageDetail>>({});
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // 初期化時にlocalStorageからお気に入りを読み込み
  useEffect(() => {
    const loadedFavorites = loadFavoritesFromStorage();
    setFavorites(loadedFavorites);
  }, []);

  // favoritesが変更されたらlocalStorageに保存
  useEffect(() => {
    saveFavoritesToStorage(favorites);
  }, [favorites]);

  const fetchImages = async (): Promise<void> => {
    if (images.length > 0) {
      // 既に取得済みの場合は再取得しない（要件: ページ遷移しても保持）
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await dogApi.fetchImages(20);
      setImages(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch images';
      setError(errorMessage);
      console.error('Error fetching images:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchImageDetail = async (id: string): Promise<ImageDetail> => {
    // キャッシュを確認
    if (imageByIdCache[id]) {
      return imageByIdCache[id];
    }

    setLoading(true);
    setError(null);
    try {
      const detail = await dogApi.fetchImageDetail(id);
      setImageByIdCache((prev) => ({ ...prev, [id]: detail }));
      return detail;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch image detail';
      setError(errorMessage);
      console.error('Error fetching image detail:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const fetchAnotherImageSameBreed = async (
    breedId: number,
    excludeImageId?: string
  ): Promise<ImageSearchItem | null> => {
    setLoading(true);
    setError(null);
    try {
      const maxRetries = 3;
      let retries = 0;
      let result: ImageSearchItem | null = null;

      while (retries < maxRetries && !result) {
        const fetched = await dogApi.fetchAnotherImageSameBreed(breedId, excludeImageId);
        
        if (fetched && fetched.id !== excludeImageId) {
          result = fetched;
        } else {
          retries++;
          // 少し待ってからリトライ（API制限対策）
          await new Promise((resolve) => setTimeout(resolve, 500));
        }
      }

      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch another image';
      setError(errorMessage);
      console.error('Error fetching another image:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (item: ImageSearchItem | ImageDetail): void => {
    setFavorites((prev) => {
      const existingIndex = prev.findIndex((fav) => fav.imageId === item.id);
      
      if (existingIndex >= 0) {
        // 削除
        return prev.filter((fav) => fav.imageId !== item.id);
      } else {
        // 追加
        const newFavorite = createFavoriteItem(item);
        return [...prev, newFavorite];
      }
    });
  };

  const isFavorite = (imageId: string): boolean => {
    return favorites.some((fav) => fav.imageId === imageId);
  };

  return (
    <DogGalleryContext.Provider
      value={{
        images,
        imageByIdCache,
        favorites,
        loading,
        error,
        fetchImages,
        fetchImageDetail,
        fetchAnotherImageSameBreed,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </DogGalleryContext.Provider>
  );
};

