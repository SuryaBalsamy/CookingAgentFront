import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ size = 'md', className = '' }) => {
  return (
    <div className={`spinner-container ${className}`}>
      <div className={`spinner spinner-${size}`}></div>
    </div>
  );
};

export default LoadingSpinner;
