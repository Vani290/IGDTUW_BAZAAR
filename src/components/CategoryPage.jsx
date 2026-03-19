import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import './CategoryPage.css';

import booksImg from "../assets/image.png";
import electronicsImg from "../assets/laptop.png";
import dressesImg from "../assets/dresses.png";
import labcoatImg from "../assets/labcoat.png";

function CategoryPage() {
  const { categoryName } = useParams();
  const [isVisible, setIsVisible] = useState(false);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    setIsVisible(false);
    fetchProducts();
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, [categoryName]);

  // Sort products whenever sortBy changes
  useEffect(() => {
    handleSort(sortBy);
  }, [sortBy, products]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      
      // Convert URL category name to match your database
      const categoryMap = {
        'books': 'Books',
        'electronic-devices': 'Electronic Devices',
        'dresses': 'Dresses',
        'lab-coats': 'Lab Coats'
      };
      
      const dbCategory = categoryMap[categoryName];
      
      console.log(`🔍 Fetching products for category: ${dbCategory}`);
      
      // Fetch from your backend with category filter
      const response = await fetch(`https://igdtuw-bazaar-backend1.onrender.com/api/products?category=${dbCategory}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      
      const data = await response.json();
      console.log('✅ Fetched products:', data);
      
      // Map backend fields to frontend fields
      const mappedProducts = data.map(product => ({
        id: product._id,
        name: product.productName,
        price: product.price,
        category: product.category,
        description: product.description,
        imageUrl: product.image, // Backend uses 'image', frontend uses 'imageUrl'
        sellerContact: product.sellerContact,
        createdAt: product.createdAt,
        featured: false
      }));
      
      console.log(`📦 Mapped ${mappedProducts.length} products`);
      setProducts(mappedProducts);
      setFilteredProducts(mappedProducts);
    } catch (error) {
      console.error('❌ Error fetching products:', error);
      setProducts([]);
      setFilteredProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // Handle sorting
  const handleSort = (sortType) => {
    let sorted = [...products];
    
    switch(sortType) {
      case 'newest':
        sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        // For now, just use newest as popularity metric
        // You can add a 'views' or 'likes' field later
        sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      default:
        break;
    }
    
    setFilteredProducts(sorted);
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    setSortBy(value);
  };

  const categoryImages = {
    'books': booksImg,
    'electronic-devices': electronicsImg,
    'dresses': dressesImg,
    'lab-coats': labcoatImg,
  };

  const categoryTitles = {
    'books': 'Books',
    'electronic-devices': 'Electronic Devices',
    'dresses': 'Dresses',
    'lab-coats': 'Lab Coats',
  };

  const categoryImage = categoryImages[categoryName];
  const categoryTitle = categoryTitles[categoryName] || 'Products';

  return (
    <main className="category-page">
      {/* Category Hero Section */}
      <div className="category-hero" style={{
        backgroundImage: `url(${categoryImage})`,
      }}>
        <div className="category-hero-overlay"></div>
        <div className="container">
          <div className="category-hero-content">
            <div className="breadcrumb">
              <Link to="/">Home</Link>
              <span className="breadcrumb-separator">→</span>
              <Link to="/buy">Buy</Link>
              <span className="breadcrumb-separator">→</span>
              <span className="breadcrumb-current">{categoryTitle}</span>
            </div>
            <h1 className={`category-title ${isVisible ? 'visible' : ''}`}>
              {categoryTitle}
            </h1>
            <p className={`category-description ${isVisible ? 'visible' : ''}`}>
              Discover amazing deals from your campus community
            </p>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="container">
        <div className="category-controls">
          <div className="product-count">
            <span className="count-number">{filteredProducts.length}</span>
            <span className="count-label">items available</span>
          </div>
          
          <div className="filter-controls">
            <select 
              className="filter-select"
              value={sortBy}
              onChange={handleSortChange}
            >
              <option value="newest">Sort by: Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className={`product-grid ${isVisible ? 'visible' : ''}`}>
          {loading ? (
            <div className="loading-message">
              <div className="loader-spinner"></div>
              <p>Loading products...</p>
            </div>
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <Link 
                key={product.id} 
                to={`/products/${product.id}`}
                style={{ textDecoration: 'none' }}
              >
                <ProductCard
                  name={product.name}
                  price={product.price}
                  image={product.imageUrl}
                  featured={index === 0}
                />
              </Link>
            ))
          ) : (
            <div className="no-products">
              <div className="no-products-icon">📦</div>
              <h3>No items available yet</h3>
              <p>Be the first to list an item in this category!</p>
              <Link to="/sell" className="add-item-button">
                List Your Item
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* CTA Section */}
      <div className="category-cta">
        <div className="container">
          <h2>Have something to sell?</h2>
          <p>List your items and reach hundreds of students on campus</p>
          <Link to="/sell" className="cta-button">
            Start Selling
            <span className="button-arrow">→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

export default CategoryPage;