import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './GlobalNav.css';

export const GlobalNav: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="global-nav">
      <Link
        to="/dogs"
        className={`nav-link ${location.pathname.startsWith('/dogs') ? 'active' : ''}`}
      >
        犬の画像一覧
      </Link>
      <Link
        to="/favorites"
        className={`nav-link ${location.pathname === '/favorites' ? 'active' : ''}`}
      >
        お気に入り
      </Link>
    </nav>
  );
};

