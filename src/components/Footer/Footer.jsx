import React from 'react';
import { ChefHat } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        
        <div className="footer-brand">
          <div className="footer-logo">
            <ChefHat className="footer-icon" />
            <span>CookWise AI</span>
          </div>
          <p className="footer-description">
            Discover delicious recipes using the ingredients already available in your kitchen. Premium cooking made effortlessly simple.
          </p>
          <div className="social-links">
            <a href="#twitter" className="social-link" aria-label="Twitter">TW</a>
            <a href="#instagram" className="social-link" aria-label="Instagram">IG</a>
            <a href="#facebook" className="social-link" aria-label="Facebook">FB</a>
          </div>
        </div>
        
        <div className="footer-links-grid">
          <div className="footer-link-group">
            <h4>Product</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#recipes">Recipes</a></li>
            </ul>
          </div>
          <div className="footer-link-group">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-link-group">
            <h4>Legal</h4>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#cookies">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} CookWise AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
