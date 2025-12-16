import React from 'react';
import { ImageDetail } from '../types/dog';
import { FavoriteButton } from './FavoriteButton';
import './DetailPanel.css';

interface DetailPanelProps {
  image: ImageDetail;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onFetchAnother?: () => void;
  loadingAnother?: boolean;
}

export const DetailPanel: React.FC<DetailPanelProps> = ({
  image,
  isFavorite,
  onToggleFavorite,
  onFetchAnother,
  loadingAnother,
}) => {
  const breed = image.breeds && image.breeds.length > 0 ? image.breeds[0] : null;

  const breedName = breed?.name || 'N/A';
  const weight = breed?.weight?.metric || 'N/A';
  const height = breed?.height?.metric || 'N/A';
  const origin = breed?.origin || 'N/A';
  const temperament = breed?.temperament || 'N/A';

  return (
    <div className="detail-panel">
      <div className="detail-image-container">
        <img src={image.url} alt={breedName} className="detail-image" />
        <div className="detail-favorite-button">
          <FavoriteButton isFavorite={isFavorite} onClick={onToggleFavorite} />
        </div>
      </div>
      <div className="detail-info">
        <h2 className="detail-title">{breedName}</h2>
        <dl className="detail-list">
          <div className="detail-item">
            <dt>体重</dt>
            <dd>{weight}</dd>
          </div>
          <div className="detail-item">
            <dt>体高</dt>
            <dd>{height}</dd>
          </div>
          <div className="detail-item">
            <dt>原産国</dt>
            <dd>{origin}</dd>
          </div>
          <div className="detail-item">
            <dt>気質</dt>
            <dd>{temperament}</dd>
          </div>
        </dl>
        {onFetchAnother && breed && (
          <button
            onClick={onFetchAnother}
            disabled={loadingAnother}
            className="fetch-another-button"
          >
            {loadingAnother ? '読み込み中...' : '別の画像を見る'}
          </button>
        )}
      </div>
    </div>
  );
};

