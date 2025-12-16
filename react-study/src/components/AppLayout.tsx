import React from 'react';
import { Outlet } from 'react-router-dom';
import { GlobalNav } from './GlobalNav';
import './AppLayout.css';

export const AppLayout: React.FC = () => {
  return (
    <div className="app-layout">
      <header className="app-header">
        <h1 className="app-title">犬の画像ギャラリー</h1>
        <GlobalNav />
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
};

