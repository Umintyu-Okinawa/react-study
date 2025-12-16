import React from 'react';
import './ErrorMessage.css';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className="error-message-container">
      <p className="error-text">エラー: {message}</p>
      {onRetry && (
        <button onClick={onRetry} className="retry-button">
          再試行
        </button>
      )}
    </div>
  );
};

