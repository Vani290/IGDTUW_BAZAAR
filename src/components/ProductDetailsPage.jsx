// src/components/ProductDetailsPage.jsx

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

function ProductDetailsPage() {
  const { id } = useParams(); // Gets the product ID from the URL
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        // Fetching ONE specific product by its ID from the backend
        const response = await fetch(`https://igdtuw-bazaar-backend1.onrender.com/api/products/${id}`);
        
        if (!response.ok) {
          throw new Error('Product not found or server error.');
        }
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError("Error fetching product details: " + err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleContactClick = () => {
    if (product && product.sellerContact) {
      alert(`To contact the seller, please use: \n\n${product.sellerContact}`);
    } else {
      alert("Seller contact information is not available for this product.");
    }
  };

  if (loading) {
    return <main><div className="container" style={{padding: '3rem'}}>Loading product details...</div></main>;
  }

  if (error || !product) {
    return <main><div className="container" style={{padding: '3rem', color: 'red'}}>Error: Product not found.</div></main>;
  }

  // Once data is loaded, display it beautifully
  return (
    <main>
      <div className="container product-detail-container">
        <div className="detail-image-box">
          <img src={product.image} alt={product.productName} className="detail-image" />
        </div>
        <div className="detail-info-box">
          <h1 className="detail-title">{product.productName}</h1>
          <p className="detail-price">₹{product.price.toLocaleString()}</p>
          <p className="detail-category">Category: <span>{product.category}</span></p>

          <h2 className="detail-section-title">Description</h2>
          <p className="detail-description">{product.description}</p>
          
          <button onClick={handleContactClick} className="detail-contact-button">
            Contact Seller Now
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProductDetailsPage;