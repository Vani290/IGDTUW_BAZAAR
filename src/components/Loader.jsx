// src/components/Loader.jsx
import React from 'react';
import './Loader.css';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="loader-content">
        {/* Simple Loading message for basic functionality */}
        <h1 className="text-xl font-bold text-gray-800">Loading...</h1>
        <p className="text-sm text-gray-500 mt-2">Preparing IGDTUW Bazaar</p>
      </div>
    </div>
  );
};

export default Loader;
