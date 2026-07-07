import React from 'react';
import './SkeletonResult.css';
import '../ResultSection/ResultSection.css'; // Reuse grid layout

const SkeletonResult = () => {
  return (
    <div className="result-section skeleton-section animate-fade-in">
      <div className="result-grid">
        
        {/* Card 1: Recipes Skeleton */}
        <div className="result-card skeleton-card">
          <div className="skeleton-header">
            <div className="skeleton-icon pulse"></div>
            <div className="skeleton-title pulse"></div>
          </div>
          <div className="skeleton-badges">
            <div className="skeleton-badge pulse"></div>
            <div className="skeleton-badge pulse"></div>
            <div className="skeleton-badge pulse" style={{ width: '70%' }}></div>
          </div>
        </div>

        {/* Card 2: Ingredients Skeleton */}
        <div className="result-card skeleton-card">
          <div className="skeleton-header">
            <div className="skeleton-icon pulse"></div>
            <div className="skeleton-title pulse"></div>
          </div>
          <div className="skeleton-list">
            <div className="skeleton-subtitle pulse"></div>
            <div className="skeleton-list-item pulse"></div>
            <div className="skeleton-list-item pulse"></div>
            <div className="skeleton-list-item pulse" style={{ width: '60%' }}></div>
            
            <div className="skeleton-subtitle pulse" style={{ marginTop: '1rem' }}></div>
            <div className="skeleton-list-item pulse"></div>
            <div className="skeleton-list-item pulse" style={{ width: '80%' }}></div>
          </div>
        </div>

        {/* Card 3: Steps Skeleton */}
        <div className="result-card skeleton-card result-card-steps">
          <div className="skeleton-header">
            <div className="skeleton-icon pulse"></div>
            <div className="skeleton-title pulse"></div>
          </div>
          <div className="skeleton-timeline">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="skeleton-timeline-item">
                <div className="skeleton-timeline-circle pulse"></div>
                <div className="skeleton-timeline-content pulse"></div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default SkeletonResult;
