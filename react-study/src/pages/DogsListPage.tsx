import React, { useEffect } from 'react';
import { useDogGallery } from '../contexts/DogGalleryContext';
import { DogCard } from '../components/DogCard';
import { DogGrid } from '../components/DogGrid';
import { Loading } from '../components/Loading';
import { ErrorMessage } from '../components/ErrorMessage';
import './DogsListPage.css';

export const DogsListPage: React.FC = () => {
  const {
    images,
    loading,
    error,
    fetchImages,
    toggleFavorite,
    isFavorite,
  } = useDogGallery();

  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  if (loading && images.length === 0) {
    return <Loading />;
  }

  if (error && images.length === 0) {
    return <ErrorMessage message={error} onRetry={fetchImages} />;
  }

  return (
    <div className="dogs-list-page">
      <h2 className="page-title">犬の画像一覧</h2>
      {error && <ErrorMessage message={error} />}
      {images.length === 0 ? (
        <p className="empty-message">画像が見つかりません</p>
      ) : (
        <DogGrid>
          {images.map((image) => (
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

