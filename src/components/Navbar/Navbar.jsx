import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChefHat } from 'lucide-react';
import Button from '../Button/Button';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <ChefHat className="logo-icon" />
          <span className="logo-text">CookWise AI</span>
        </Link>
        
        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <a href="#how-it-works" className="nav-link">How It Works</a>
          <a href="#features" className="nav-link">Features</a>
        </div>
        
        <div className="navbar-actions">
          <Link to="/login" className="nav-link nav-login">Login</Link>
          <Link to="/signup">
            <Button variant="primary" size="md" className="nav-cta">Get Started</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
