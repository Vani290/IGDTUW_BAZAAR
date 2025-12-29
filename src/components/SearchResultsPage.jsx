// src/components/SearchResultsPage.jsx

import React from 'react';
import { useParams } from 'react-router-dom';

function SearchResultsPage() {
  const { query } = useParams();

  return (
    <main>
      <div className="container">
        <h1 className="page-title">Search results for "{query}"</h1>
        <div className="product-list">
          {/* Products will be displayed here */}
        </div>
      </div>
    </main>
  );
}

export default SearchResultsPage;