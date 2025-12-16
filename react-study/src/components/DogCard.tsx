import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ImageSearchItem } from '../types/dog';
import { FavoriteButton } from './FavoriteButton';
import './DogCard.css';

interface DogCardProps {
  image: ImageSearchItem;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export const DogCard: React.FC<DogCardProps> = ({
  image,
  isFavorite,
  onToggleFavorite,
}) => {
  const navigate = useNavigate();

  const breedName = image.breeds && image.breeds.length > 0 && image.breeds[0].name
    ? image.breeds[0].name
    : 'N/A';

  const handleImageClick = () => {
    navigate(`/dogs/${image.id}`);
  };

  const handleFavoriteClick = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    onToggleFavorite();
  };

  return (
    <div className="dog-card">
      <div className="dog-card-image-container" onClick={handleImageClick}>
        <img
          src={image.url}
          alt={breedName}
          className="dog-card-image"
          loading="lazy"
        />
        <div className="dog-card-overlay">
          <FavoriteButton
            isFavorite={isFavorite}
            onClick={handleFavoriteClick}
          />
        </div>
      </div>
      <div className="dog-card-info">
        <h3 className="dog-card-breed">{breedName}</h3>
      </div>
    </div>
  );
};

