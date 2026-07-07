import React from 'react';
import './EmptyState.css';

const EmptyState = () => {
  return (
    <div className="empty-state animate-fade-in">
      <div className="empty-illustration">
        <div className="empty-illustration-bg"></div>
        
        {/* Center Hat (Does NOT spin) */}
        <div className="empty-center-object">
          <img src="/assets/3d_chef_hat.png" alt="Chef Hat" />
        </div>
        
        <div className="empty-circular-layout">
          {/* Orbiting Small Veggies (Spins) */}
          <div className="empty-orbit e-pos-1"><img src="/assets/3d_tomato.png" alt="Tomato" /></div>
          <div className="empty-orbit e-pos-2"><img src="/assets/3d_onion.png" alt="Onion" /></div>
          <div className="empty-orbit e-pos-3"><span className="empty-emoji">🥕</span></div>
          <div className="empty-orbit e-pos-4"><span className="empty-emoji">🫑</span></div>
        </div>
      </div>
      
      <h3 className="empty-message">
        Your AI cooking recommendations will appear here.
      </h3>
      <p className="empty-subtext" style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', opacity: 0.8, fontSize: '0.95rem' }}>
        Enter your ingredients and let AI help you cook smarter.
      </p>
    </div>
  );
};

export default EmptyState;
