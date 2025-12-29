import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animations after component mounts
    setIsVisible(true);
  }, []);

  const handleCategoryChange = (event) => {
    const category = event.target.value;
    if (category) {
      navigate(`/${category}`);
    }
  };

  return (
    <main className="landing-main">
      {/* Animated gradient orbs */}
      <div className="gradient-orb orb-1"></div>
      <div className="gradient-orb orb-2"></div>
      <div className="gradient-orb orb-3"></div>

      <div className={`container landing-page-content ${isVisible ? 'visible' : ''}`}>
        {/* Hero Title with typing effect */}
        <h1 className="hero-title">
          <span className="title-main">IGDTUW</span>
          <span className="title-accent">Bazaar</span>
        </h1>

        {/* Search Container */}
        <div className="search-container">
          <div className="search-wrapper">
            <svg className="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM18 18l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <select onChange={handleCategoryChange} className="category-select">
              <option value="">Search By Category</option>
              <option value="books">📚 Books</option>
              <option value="dresses">👗 Dresses</option>
              <option value="electronic-devices">💻 Electronic Devices</option>
              <option value="lab-coats">🥼 Lab Coats</option>
            </select>
          </div>
        </div>

        {/* Tagline */}
        <h2 className="tagline">
          <span className="tagline-word">Buy</span>
          <span className="tagline-separator">•</span>
          <span className="tagline-word">Sell</span>
          <span className="tagline-separator">•</span>
          <span className="tagline-word">Share</span>
          <div className="tagline-subtitle">with your campus community</div>
        </h2>

        {/* Action Buttons */}
        <div className="action-buttons">
          <Link to="/buy" className="action-link">
            <div className="circle-button">
              <span className="button-text">Buy</span>
              <div className="button-bg"></div>
              <div className="button-particles">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </Link>

          <Link to="/sell" className="action-link">
            <div className="circle-button circle-button-primary">
              <span className="button-text">Sell</span>
              <div className="button-bg"></div>
              <div className="button-particles">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </Link>

          <Link to="/share" className="action-link">
            <div className="circle-button">
              <span className="button-text">Share</span>
              <div className="button-bg"></div>
              <div className="button-particles">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </Link>
        </div>

        {/* Stats Section */}
        <div className="stats-section">
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Active Users</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">1000+</div>
            <div className="stat-label">Items Listed</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">100%</div>
            <div className="stat-label">Campus Safe</div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default LandingPage;