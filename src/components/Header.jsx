// src/components/Header.jsx

import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <div className="logo">Igdtuw Bazaar</div>
        <nav>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/sell">Sell</Link></li>
            <li><Link to="/buy">Buy</Link></li>
            
            {/* 💡 AUTHENTICATION LINK */}
            <li><Link to="/login">Login</Link></li>
            
            {/* 💡 PROFILE LINK */}
            <li><Link to="/profile">Profile</Link></li> 
            
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
