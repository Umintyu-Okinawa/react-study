import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDogGallery } from '../contexts/DogGalleryContext';
import { DogCard } from '../components/DogCard';
import { DogGrid } from '../components/DogGrid';
import { ImageSearchItem } from '../types/dog';
import './FavoritesPage.css';

export const FavoritesPage: React.FC = () => {
  const { favorites, toggleFavorite, isFavorite } = useDogGallery();
  const navigate = useNavigate();

  // FavoriteItemをImageSearchItemに変換（表示用）
  const favoriteImages: ImageSearchItem[] = favorites.map((fav) => ({
    id: fav.imageId,
    url: fav.imageUrl,
    breeds: fav.breedName !== 'N/A' ? [{ id: 0, name: fav.breedName }] : undefined,
  }));

  return (
    <div className="favorites-page">
      <h2 className="page-title">お気に入り</h2>
      {favorites.length === 0 ? (
        <div className="empty-favorites">
          <p>お気に入りがありません</p>
          <button onClick={() => navigate('/dogs')} className="browse-button">
            画像を探す
          </button>
        </div>
      ) : (
        <DogGrid>
          {favoriteImages.map((image) => (
            <DogCard
              key={image.id}
              image={image}
              isFavorite={isFavorite(image.id)}
              onToggleFavorite={() => toggleFavorite(image)}
            />
          ))}
        </DogGrid>
      )}
    </div>
  );
};

