import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { DogGalleryProvider } from './contexts/DogGalleryContext';
import { AppLayout } from './components/AppLayout';
import { DogsListPage } from './pages/DogsListPage';
import { DogDetailPage } from './pages/DogDetailPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import './App.css';

function App() {
  return (
    <DogGalleryProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/dogs" replace />} />
          <Route element={<AppLayout />}>
            <Route path="/dogs" element={<DogsListPage />} />
            <Route path="/dogs/:imageId" element={<DogDetailPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Router>
    </DogGalleryProvider>
  );
}

export default App;
