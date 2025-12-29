import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AnimatedBackground from "./components/AnimatedBackground";
import "./App.css";

import booksImg from "./assets/image.png";
import electronicsImg from "./assets/laptop.png";
import dressesImg from "./assets/dresses.png";
import labcoatImg from "./assets/labcoat.png";

import LoginPage from './components/LoginPage.jsx'; 
import SignupPage from './components/SignupPage.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import LandingPage from './components/LandingPage.jsx';
import CategoryPage from './components/CategoryPage.jsx';
import SellPage from './components/SellPage.jsx';
import SharePage from './components/SharePage.jsx';
import CreatorsPage from './components/CreatorsPage.jsx';
import ProfilePage from './components/ProfilePage.jsx'; 
import Loader from './components/Loader.jsx';
import ProductDetailsPage from './components/ProductDetailsPage.jsx'; 
import './App.css';

// Category Card Component - shows on /buy page
function CategoryCard({ name, image, link }) {
  return (
    <Link to={link} style={{ textDecoration: 'none' }}>
      <div className="category-box">
        <div 
          className="category-image"
          style={{ backgroundImage: `url(${image})` }}
        >
          <div className="category-overlay"></div>
        </div>
        <div className="category-info">
          <h3>{name}</h3>
          <p>Browse items</p>
        </div>
      </div>
    </Link>
  );
}

// Buy Page Component - shows 4 category boxes
function BuyPage() {
  const categories = [
    { 
      id: 1, 
      name: "Books", 
      image: booksImg,
      link: "/books"
    },
    { 
      id: 2, 
      name: "Electronic Devices", 
      image: electronicsImg,
      link: "/electronic-devices"
    },
    { 
      id: 3, 
      name: "Dresses", 
      image: dressesImg,
      link: "/dresses"
    },
    { 
      id: 4, 
      name: "Lab Coats", 
      image: labcoatImg,
      link: "/lab-coats"
    },
  ];

  return (
    <main>
      <div className="container buy-page-container">
        <h1 className="page-title">खरीदें (BUY)</h1>
        <p className="page-subtitle">Choose a category to browse items</p>
        <div className="category-grid">
          {categories.map(cat => (
            <CategoryCard 
              key={cat.id} 
              name={cat.name} 
              image={cat.image}
              link={cat.link}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      {/* Loader */}
      {loading && <Loader />} 
      
      {/* Main App */}
      <div className={`app-container ${loading ? 'hidden-content' : ''}`}> 
        <AnimatedBackground />
        <Header />
        
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/buy" element={<BuyPage />} />
          <Route path="/sell" element={<SellPage />} />
          <Route path="/share" element={<SharePage />} />
          <Route path="/creators" element={<CreatorsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/login" element={<LoginPage />} /> 
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} /> 
          
          {/* Category routes - these show actual products */}
          <Route path="/books" element={<CategoryPage />} />
          <Route path="/electronic-devices" element={<CategoryPage />} />
          <Route path="/dresses" element={<CategoryPage />} />
          <Route path="/lab-coats" element={<CategoryPage />} />
        </Routes>
        
        <Footer />
      </div>
      
      {/* Background particles */}
      <div className="background-animation">
        {Array.from({ length: 30 }).map((_, i) => (
          <span key={i} style={{
            left: `${Math.random() * 100}%`,
            bottom: `-${Math.random() * 20}px`,
            animationDelay: `${Math.random() * 20}s`,
            animationDuration: `${10 + Math.random() * 10}s`
          }}></span>
        ))}
      </div>
    </Router>
  );
}

export default App;
