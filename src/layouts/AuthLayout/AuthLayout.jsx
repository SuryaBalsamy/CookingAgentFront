import React from 'react';
import { Link } from 'react-router-dom';
import { ChefHat } from 'lucide-react';
import './AuthLayout.css';

const AuthLayout = ({ children }) => {
  return (
    <div className="auth-layout animate-fade-in">
      
      {/* Left Side: Immersive Illustration */}
      <div className="auth-illustration">
        <div className="auth-illustration-bg"></div>
        <div className="auth-illustration-glow"></div>
        
        <div className="auth-logo-container">
          <Link to="/" className="auth-logo">
            <ChefHat size={32} className="auth-logo-icon" />
            <span>CookWise AI</span>
          </Link>
        </div>

        <div className="auth-quote">
          <h3>"Every great meal starts with the right ingredients."</h3>
        </div>
        
        {/* Floating Objects (Reused from Landing Page) */}
        <div className="auth-floating-scene">
          <div className="circular-layout auth-circular">
            {/* Center Hat */}
            <div className="center-object">
              <div className="floating-object img-container center-img">
                <img src="/assets/3d_chef_hat.png" alt="Chef Hat" />
              </div>
            </div>
            
            {/* Orbiting Objects */}
            <div className="orbit-item pos-1 animate-float-fast">
              <div className="floating-object orbit-icon">
                <img src="/assets/3d_tomato.png" alt="Tomato" />
              </div>
            </div>
            <div className="orbit-item pos-2 animate-float">
              <div className="floating-object orbit-icon">
                <img src="/assets/3d_onion.png" alt="Onion" />
              </div>
            </div>
            <div className="orbit-item pos-3 animate-float-slow">
              <div className="floating-object orbit-icon">🍳</div>
            </div>
            <div className="orbit-item pos-4 animate-float-fast">
              <div className="floating-object orbit-icon">🥕</div>
            </div>
            <div className="orbit-item pos-5 animate-float">
              <div className="floating-object orbit-icon">🫑</div>
            </div>
            <div className="orbit-item pos-6 animate-float-slow">
              <div className="floating-object orbit-icon">🥘</div>
            </div>
            <div className="orbit-item pos-7 animate-float-fast">
              <div className="floating-object orbit-icon">🍞</div>
            </div>
            <div className="orbit-item pos-8 animate-float">
              <div className="floating-object orbit-icon">🥄</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Auth Form */}
      <div className="auth-form-container">
        <div className="auth-form-wrapper">
          {children}
        </div>
      </div>
      
    </div>
  );
};

export default AuthLayout;
