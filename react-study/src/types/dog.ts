// The Dog API レスポンス型定義

export interface Breed {
  id: number;
  name: string;
  weight?: {
    imperial?: string;
    metric?: string;
  };
  height?: {
    imperial?: string;
    metric?: string;
  };
  origin?: string;
  temperament?: string;
}

export interface ImageSearchItem {
  id: string;
  url: string;
  width?: number;
  height?: number;
  breeds?: Breed[];
}

export interface ImageDetail {
  id: string;
  url: string;
  width?: number;
  height?: number;
  breeds?: Breed[];
}

