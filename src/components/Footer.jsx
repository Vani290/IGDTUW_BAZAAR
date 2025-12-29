import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>&copy; 2025 Igdtuw Bazaar. All Rights Reserved.</p>
        <p><Link to="/creators">Meet The Creators</Link></p>
      </div>
    </footer>
  );
}

export default Footer;