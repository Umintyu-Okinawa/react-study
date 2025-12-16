import { ImageSearchItem, ImageDetail } from '../types/dog';

const BASE_URL = 'https://api.thedogapi.com/v1';

// 環境変数からAPIキーを取得（Vite想定だが、Create React Appの場合はprocess.envを使用）
const getApiKey = (): string => {
  // Viteの場合
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    return import.meta.env.VITE_DOG_API_KEY || '';
  }
  // Create React Appの場合（フォールバック）
  if (typeof process !== 'undefined' && process.env) {
    return process.env.REACT_APP_DOG_API_KEY || '';
  }
  return '';
};

const apiKey = getApiKey();

const headers: HeadersInit = {
  'Content-Type': 'application/json',
};

if (apiKey) {
  headers['x-api-key'] = apiKey;
}

export const dogApi = {
  /**
   * 画像一覧を取得
   * @param limit 取得件数（デフォルト: 20）
   * @param hasBreeds 犬種情報がある画像のみ取得するか（オプション）
   */
  async fetchImages(limit: number = 20, hasBreeds?: boolean): Promise<ImageSearchItem[]> {
    const params = new URLSearchParams({
      limit: limit.toString(),
      size: 'med',
    });
    
    if (hasBreeds) {
      params.append('has_breeds', '1');
    }

    const response = await fetch(`${BASE_URL}/images/search?${params.toString()}`, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch images: ${response.status} ${response.statusText}`);
    }

    return response.json();
  },

  /**
   * 画像詳細を取得
   * @param imageId 画像ID
   */
  async fetchImageDetail(imageId: string): Promise<ImageDetail> {
    const response = await fetch(`${BASE_URL}/images/${imageId}`, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch image detail: ${response.status} ${response.statusText}`);
    }

    return response.json();
  },

  /**
   * 同じ犬種の別画像を取得
   * @param breedId 犬種ID
   * @param excludeImageId 除外する画像ID（オプション）
   */
  async fetchAnotherImageSameBreed(
    breedId: number,
    excludeImageId?: string
  ): Promise<ImageSearchItem | null> {
    const params = new URLSearchParams({
      limit: '1',
      breed_ids: breedId.toString(),
    });

    const response = await fetch(`${BASE_URL}/images/search?${params.toString()}`, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch another image: ${response.status} ${response.statusText}`);
    }

    const results: ImageSearchItem[] = await response.json();
    
    if (results.length === 0) {
      return null;
    }

    // 除外IDと一致する場合はnullを返す（呼び出し側でリトライ）
    if (excludeImageId && results[0].id === excludeImageId) {
      return null;
    }

    return results[0];
  },
};

