import React, { useState } from "react";
import "./ProductCard.css";

function ProductCard({ name, price, image, featured }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Use seller's uploaded image URL directly
  const productImage = image;

  // Fallback if image fails to load
  const handleImageError = () => {
    console.error('❌ Failed to load image:', productImage);
    setImageError(true);
    setImageLoaded(true);
  };

  const handleImageLoad = () => {
    console.log('✅ Image loaded successfully:', productImage);
    setImageLoaded(true);
  };

  return (
    <div className={`product-card ${!imageLoaded ? 'loading' : ''}`}>
      {/* Optional Featured Badge */}
      {featured && <div className="product-badge">Featured</div>}
      
      {/* Product Image */}
      <div className="product-image">
        {imageError ? (
          // Show placeholder when image fails
          <div className="image-placeholder">
            <span>📷</span>
            <p>Image unavailable</p>
          </div>
        ) : (
          // Show actual image
          <>
            <div
              className="product-image-bg"
              style={{ 
                backgroundImage: `url(${productImage})`,
                opacity: imageLoaded ? 1 : 0,
                transition: 'opacity 0.3s ease'
              }}
            />
            {/* Hidden img tag to detect when image loads */}
            <img 
              src={productImage} 
              alt={name}
              style={{ display: 'none' }}
              onLoad={handleImageLoad}
              onError={handleImageError}
              crossOrigin="anonymous"
            />
          </>
        )}
      </div>

      {/* Product Info */}
      <div className="product-info">
        <h3>{name}</h3>
        <p>₹{price}</p>
      </div>
    </div>
  );
}

export default ProductCard;