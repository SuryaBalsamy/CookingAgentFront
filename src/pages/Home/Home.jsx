import React from 'react';
import { Link } from 'react-router-dom';
import { 
  CheckCircle, 
  Search, 
  Wand2, 
  Utensils, 
  Sparkles, 
  ScanSearch, 
  ChefHat, 
  Zap
} from 'lucide-react';
import Button from '../../components/Button/Button';
import SectionContainer from '../../components/SectionContainer/SectionContainer';
import Card from '../../components/Card/Card';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './Home.css';

const RevealSection = ({ children, className = '' }) => {
  const ref = useScrollReveal();
  return (
    <div ref={ref} className={`reveal-on-scroll ${className}`}>
      {children}
    </div>
  );
};

const Home = () => {
  return (
    <div className="home-page animate-fade-in">
      {/* Background Enhancements */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-radial-glow"></div>
        <div className="container hero-container">
          
          {/* Left Side: Content */}
          <div className="hero-content">
            <h1 className="hero-headline">Cook Smarter with <span className="text-gradient">AI</span></h1>
            <p className="hero-subtitle">
              Discover delicious recipes using the ingredients already available in your kitchen.
            </p>
            
            <div className="hero-actions">
              <Link to="/signup">
                <Button variant="primary" size="lg">Get Started</Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary" size="lg">Login</Button>
              </Link>
            </div>

            <div className="hero-badges">
              <div className="badge"><CheckCircle size={16} className="badge-icon"/> AI Powered</div>
              <div className="badge"><CheckCircle size={16} className="badge-icon"/> Instant Recipe Suggestions</div>
              <div className="badge"><CheckCircle size={16} className="badge-icon"/> Smart Ingredient Analysis</div>
            </div>
          </div>
          
          {/* Right Side: Circular Composition */}
          <div className="hero-visuals">
            <div className="hero-visuals-bg-blur"></div>
            <div className="circular-layout">
              {/* Center */}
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
      </section>

      {/* How It Works Section */}
      <SectionContainer id="how-it-works" className="how-it-works-section relative">
        <RevealSection>
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Three simple steps to your next delicious meal.</p>
          </div>
          <div className="steps-grid">
            <Card className="premium-step-card" hoverable>
              <div className="step-badge">1</div>
              <div className="step-icon-wrapper"><Search className="step-icon"/></div>
              <h3>Enter Ingredients</h3>
              <p>Tell us what you have in your fridge and pantry. No need to be exact.</p>
            </Card>
            <Card className="premium-step-card" hoverable>
              <div className="step-badge">2</div>
              <div className="step-icon-wrapper"><Wand2 className="step-icon"/></div>
              <h3>AI Magic</h3>
              <p>Our smart AI analyzes your ingredients and finds the perfect tailored recipes.</p>
            </Card>
            <Card className="premium-step-card" hoverable>
              <div className="step-badge">3</div>
              <div className="step-icon-wrapper"><Utensils className="step-icon"/></div>
              <h3>Cook & Enjoy</h3>
              <p>Follow the easy step-by-step instructions and enjoy a great home-cooked meal.</p>
            </Card>
          </div>
        </RevealSection>
      </SectionContainer>

      {/* Features Section */}
      <SectionContainer id="features" className="features-section relative">
        <RevealSection>
          <div className="section-header">
            <h2>Why Choose CookWise AI?</h2>
            <p>Premium features designed to elevate your home cooking experience.</p>
          </div>
          <div className="features-grid">
            <Card className="premium-feature-card" hoverable>
              <div className="feature-icon-wrapper"><Sparkles className="feature-icon"/></div>
              <h4>AI Recipe Suggestions</h4>
              <p>Get highly personalized recipe suggestions based strictly on your available ingredients and dietary preferences.</p>
            </Card>
            <Card className="premium-feature-card" hoverable>
              <div className="feature-icon-wrapper"><ScanSearch className="feature-icon"/></div>
              <h4>Missing Ingredient Detection</h4>
              <p>We'll suggest clever substitutions or let you know exactly what tiny item you need to complete a dish.</p>
            </Card>
            <Card className="premium-feature-card" hoverable>
              <div className="feature-icon-wrapper"><ChefHat className="feature-icon"/></div>
              <h4>Cooking Instructions</h4>
              <p>Clear, easy-to-follow, step-by-step cooking guides crafted by AI for all skill levels.</p>
            </Card>
            <Card className="premium-feature-card" hoverable>
              <div className="feature-icon-wrapper"><Zap className="feature-icon"/></div>
              <h4>Fast & Easy Experience</h4>
              <p>Stop wondering what to cook. Get instant inspiration and drastically reduce your meal prep time.</p>
            </Card>
          </div>
        </RevealSection>
      </SectionContainer>

      {/* Call To Action Section */}
      <section className="premium-cta-section">
        <RevealSection>
          <div className="container">
            <div className="cta-content-wrapper">
              <h2>Ready to Cook Smarter?</h2>
              <p>Join thousands of users making smarter, tastier meals every day. It's completely free to start.</p>
              <Link to="/signup">
                <Button variant="primary" size="lg" className="cta-btn">Get Started</Button>
              </Link>
            </div>
          </div>
        </RevealSection>
      </section>
    </div>
  );
};

export default Home;
