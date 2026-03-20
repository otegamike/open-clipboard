import React from 'react';
import './Loader.css';

export const Loader = ({ size = 'medium' }: { size?: 'small' | 'medium' | 'large' }) => {
  return (
    <div className={`loader loader--${size}`}>
      <div className="loader__spinner"></div>
    </div>
  );
};
