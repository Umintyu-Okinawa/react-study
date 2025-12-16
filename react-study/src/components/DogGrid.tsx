import React from 'react';
import './DogGrid.css';

interface DogGridProps {
  children: React.ReactNode;
}

export const DogGrid: React.FC<DogGridProps> = ({ children }) => {
  return <div className="dog-grid">{children}</div>;
};

