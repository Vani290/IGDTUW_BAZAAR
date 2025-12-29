import React from 'react';
import './App.css'; // Make sure to import your CSS file

function HeroSection() {
  return (
    <div className="hero-container">
        {/* The rings are placed here. */}
        <div className="hero-ring ring-3"></div>
        <div className="hero-ring ring-2"></div>
        <div className="hero-ring ring-1"></div>
        
        {/* Your main bazaar content or images go here, often centered with the rings */}
        <div className="main-content">
            <h1>Welcome to the IGDTUW Bazaar</h1>
            <p>Find the best deals and projects.</p>
        </div>
    </div>
  );
}

export default HeroSection;