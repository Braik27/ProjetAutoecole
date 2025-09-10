import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ text = 'Chargement...' }) => {
  return (
    <div className="loading-spinner">
      <div className="spinner"></div>
      <p className="loading-text">{text}</p>
    </div>
  );
};

export default LoadingSpinner;
