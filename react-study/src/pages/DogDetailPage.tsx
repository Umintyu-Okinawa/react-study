import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDogGallery } from '../contexts/DogGalleryContext';
import { ImageDetail } from '../types/dog';
import { DetailPanel } from '../components/DetailPanel';
import { Loading } from '../components/Loading';
import { ErrorMessage } from '../components/ErrorMessage';
import './DogDetailPage.css';

export const DogDetailPage: React.FC = () => {
  const { imageId } = useParams<{ imageId: string }>();
  const navigate = useNavigate();
  const {
    imageByIdCache,
    loading,
    error,
    fetchImageDetail,
    fetchAnotherImageSameBreed,
    toggleFavorite,
    isFavorite,
  } = useDogGallery();

  const [currentImage, setCurrentImage] = useState<ImageDetail | null>(null);
  const [loadingAnother, setLoadingAnother] = useState(false);

  useEffect(() => {
    if (!imageId) {
      navigate('/dogs');
      return;
    }

    const loadImage = async () => {
      try {
        // キャッシュを確認
        if (imageByIdCache[imageId]) {
          setCurrentImage(imageByIdCache[imageId]);
          return;
        }

        const detail = await fetchImageDetail(imageId);
        setCurrentImage(detail);
      } catch (err) {
        console.error('Failed to load image detail:', err);
      }
    };

    loadImage();
  }, [imageId, fetchImageDetail, imageByIdCache, navigate]);

  const handleFetchAnother = async () => {
    if (!currentImage || !currentImage.breeds || currentImage.breeds.length === 0) {
      return;
    }

    const breedId = currentImage.breeds[0].id;
    if (!breedId) {
      return;
    }

    setLoadingAnother(true);
    try {
      const newImage = await fetchAnotherImageSameBreed(breedId, currentImage.id);
      
      if (newImage) {
        // 新しい画像の詳細情報を取得
        const detail = await fetchImageDetail(newImage.id);
        setCurrentImage(detail);
        // URLを更新して詳細ページを再読み込み
        navigate(`/dogs/${newImage.id}`, { replace: true });
      } else {
        alert('同じ犬種の別画像が見つかりませんでした');
      }
    } catch (err) {
      console.error('Failed to fetch another image:', err);
      alert('別画像の取得に失敗しました');
    } finally {
      setLoadingAnother(false);
    }
  };

  if (loading && !currentImage) {
    return <Loading />;
  }

  if (error && !currentImage) {
    return <ErrorMessage message={error} onRetry={() => imageId && fetchImageDetail(imageId)} />;
  }

  if (!currentImage) {
    return (
      <div className="dog-detail-page">
        <p>画像が見つかりません</p>
        <button onClick={() => navigate('/dogs')} className="back-button">
          一覧に戻る
        </button>
      </div>
    );
  }

  return (
    <div className="dog-detail-page">
      <button onClick={() => navigate('/dogs')} className="back-button">
        ← 一覧に戻る
      </button>
      <DetailPanel
        image={currentImage}
        isFavorite={isFavorite(currentImage.id)}
        onToggleFavorite={() => toggleFavorite(currentImage)}
        onFetchAnother={
          currentImage.breeds && currentImage.breeds.length > 0
            ? handleFetchAnother
            : undefined
        }
        loadingAnother={loadingAnother}
      />
    </div>
  );
};

