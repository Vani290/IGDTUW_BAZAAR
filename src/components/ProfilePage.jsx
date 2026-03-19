import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './ProfilePage.css';

function ProfilePage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [myProducts, setMyProducts] = useState([]);
  const [mySharedItems, setMySharedItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get user data from localStorage
    const userData = localStorage.getItem('user');
    
    if (!userData) {
      // Not logged in - redirect to login
      alert('Please login first!');
      navigate('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    
    // Fetch user's products and shared items
    fetchMyItems(parsedUser.userId);
  }, [navigate]);

  const fetchMyItems = async (userId) => {
    try {
      // Fetch all products
      const productsRes = await fetch('https://igdtuw-bazaar-backend1.onrender.com/api/products');
      const allProducts = await productsRes.json();
      
      // Fetch all shared items
      const sharedRes = await fetch('https://igdtuw-bazaar-backend1.onrender.com/api/shared-items');
      const allShared = await sharedRes.json();
      
      // Filter user's items (for now showing all - you can add user filtering)
      setMyProducts(allProducts.slice(0, 3)); // Show first 3 as example
      setMySharedItems(allShared.slice(0, 3)); // Show first 3 as example
      
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    alert('Logged out successfully!');
    navigate('/');
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="loader-spinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <main className="profile-page">
      <div className="container">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar">
            {user.userName ? user.userName.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="profile-info">
            <h1 className="profile-name">{user.userName || 'User'}</h1>
            <p className="profile-email">{user.email || 'email@igdtuw.ac.in'}</p>
            <p className="profile-member-since">
              Member since {new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
            </p>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>

        {/* Stats Section */}
        <div className="profile-stats">
          <div className="stat-card">
            <div className="stat-icon">🛍️</div>
            <div className="stat-info">
              <div className="stat-number">{myProducts.length}</div>
              <div className="stat-label">Items Listed</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🤝</div>
            <div className="stat-info">
              <div className="stat-number">{mySharedItems.length}</div>
              <div className="stat-label">Items Shared</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-info">
              <div className="stat-number">4.8</div>
              <div className="stat-label">Rating</div>
            </div>
          </div>
        </div>

        {/* My Listings Section */}
        <div className="profile-section">
          <div className="section-header">
            <h2>My Listings</h2>
            <Link to="/sell" className="action-link">+ Add New</Link>
          </div>
          
          {myProducts.length > 0 ? (
            <div className="items-grid">
              {myProducts.map(product => (
                <div key={product._id} className="profile-item-card">
                  <div 
                    className="item-image"
                    style={{ backgroundImage: `url(${product.image})` }}
                  />
                  <div className="item-details">
                    <h3>{product.productName}</h3>
                    <p className="item-price">₹{product.price}</p>
                    <span className="item-category">{product.category}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No items listed yet</p>
              <Link to="/sell" className="empty-action">List Your First Item</Link>
            </div>
          )}
        </div>

        {/* My Shared Items Section */}
        <div className="profile-section">
          <div className="section-header">
            <h2>My Shared Items</h2>
            <Link to="/share" className="action-link">+ Share New</Link>
          </div>
          
          {mySharedItems.length > 0 ? (
            <div className="items-grid">
              {mySharedItems.map(item => (
                <div key={item._id} className="profile-item-card">
                  <div 
                    className="item-image"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                  <div className="item-details">
                    <h3>{item.itemName}</h3>
                    <p className="item-dates">
                      {new Date(item.availableFrom).toLocaleDateString()} - {new Date(item.availableTo).toLocaleDateString()}
                    </p>
                    <span className="item-category">{item.category}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No items shared yet</p>
              <Link to="/share" className="empty-action">Share Your First Item</Link>
            </div>
          )}
        </div>

        {/* Account Settings */}
        <div className="profile-section">
          <h2>Account Settings</h2>
          <div className="settings-list">
            <div className="setting-item">
              <span>📧 Email Notifications</span>
              <label className="toggle">
                <input type="checkbox" defaultChecked />
                <span className="slider"></span>
              </label>
            </div>
            <div className="setting-item">
              <span>🔔 Product Updates</span>
              <label className="toggle">
                <input type="checkbox" defaultChecked />
                <span className="slider"></span>
              </label>
            </div>
            <div className="setting-item">
              <span>👁️ Profile Visibility</span>
              <label className="toggle">
                <input type="checkbox" defaultChecked />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProfilePage;