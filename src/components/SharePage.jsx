import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './SharePage.css';

function SharePage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [sharedItems, setSharedItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    itemName: '',
    description: '',
    image: '',
    category: '',
    contact: '',
    availableFrom: '',
    availableTo: ''
  });

  // Fetch shared items on component mount
  useEffect(() => {
    fetchSharedItems();
  }, []);

  const fetchSharedItems = async () => {
    try {
      const response = await fetch('https://igdtuw-bazaar-backend1.onrender.com/api/shared-items');
      
      if (!response.ok) {
        throw new Error('Failed to fetch shared items');
      }
      
      const data = await response.json();
      console.log('✅ Fetched shared items:', data);
      setSharedItems(data);
    } catch (error) {
      console.error('❌ Error fetching shared items:', error);
      setSharedItems([]);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log('📤 Submitting shared item:', formData);

      const response = await fetch('https://igdtuw-bazaar-backend1.onrender.com/api/shared-items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to share item');
      }

      const data = await response.json();
      console.log('✅ Item shared successfully:', data);

      alert('Item shared successfully! 🎉');
      
      // Reset form
      setFormData({
        itemName: '',
        description: '',
        image: '',
        category: '',
        contact: '',
        availableFrom: '',
        availableTo: ''
      });

      // Refresh shared items list
      fetchSharedItems();
      setShowForm(false);
      
    } catch (error) {
      console.error('❌ Error sharing item:', error);
      alert(`Failed to share item: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="share-page">
      <div className="container">
        {/* Header Section */}
        <div className="share-header">
          <h1 className="page-title">Share Items 🤝</h1>
          <p className="page-description">
            Share items with your campus community for free. No money exchange - just helping each other out!
          </p>
          <button 
            className="add-share-button"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? '❌ Cancel' : '➕ Share an Item'}
          </button>
        </div>

        {/* Share Form */}
        {showForm && (
          <div className="share-form-container">
            <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.8rem' }}>
              Share Your Item
            </h2>
            
            <form onSubmit={handleSubmit} className="share-form">
              <div>
                <label htmlFor="itemName">Item Name *</label>
                <input
                  type="text"
                  id="itemName"
                  name="itemName"
                  value={formData.itemName}
                  onChange={handleChange}
                  placeholder="e.g., Scientific Calculator, Umbrella"
                  required
                />
              </div>

              <div>
                <label htmlFor="category">Category *</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a category</option>
                  <option value="Books">Books</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Stationery">Stationery</option>
                  <option value="Sports">Sports Equipment</option>
                  <option value="Others">Others</option>
                </select>
              </div>

              <div>
                <label htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the item and how it can be used"
                  required
                  rows="4"
                />
              </div>

              <div>
                <label htmlFor="image">Image URL *</label>
                <input
                  type="url"
                  id="image"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  required
                />
                <small style={{ color: '#94a3b8', fontSize: '0.85rem', display: 'block', marginTop: '0.5rem' }}>
                  Upload to Imgur or ImgBB and paste URL here
                </small>
              </div>

              <div className="date-fields">
                <div>
                  <label htmlFor="availableFrom">Available From *</label>
                  <input
                    type="date"
                    id="availableFrom"
                    name="availableFrom"
                    value={formData.availableFrom}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="availableTo">Available Till *</label>
                  <input
                    type="date"
                    id="availableTo"
                    name="availableTo"
                    value={formData.availableTo}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact">Contact (Email/Phone) *</label>
                <input
                  type="text"
                  id="contact"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="email@example.com or 9876543210"
                  required
                />
              </div>

              <button 
                type="submit" 
                className="submit-button"
                disabled={loading}
              >
                {loading ? 'Sharing...' : '🤝 Share Item'}
              </button>
            </form>
          </div>
        )}

        {/* Shared Items List */}
        <div className="shared-items-section">
          <h2 className="section-title">
            Available Shared Items ({sharedItems.length})
          </h2>

          {sharedItems.length > 0 ? (
            <div className="shared-items-grid">
              {sharedItems.map((item) => (
                <div key={item._id} className="shared-item-card">
                  <div 
                    className="shared-item-image"
                    style={{ backgroundImage: `url(${item.image})` }}
                  >
                    <div className="item-badge">{item.category}</div>
                  </div>
                  
                  <div className="shared-item-content">
                    <h3>{item.itemName}</h3>
                    <p className="item-description">{item.description}</p>
                    
                    <div className="item-dates">
                      <span>📅 Available:</span>
                      <span>{new Date(item.availableFrom).toLocaleDateString()} - {new Date(item.availableTo).toLocaleDateString()}</span>
                    </div>

                    <button 
                      className="contact-button"
                      onClick={() => {
                        alert(`Contact: ${item.contact}`);
                      }}
                    >
                      📞 Contact
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-items">
              <div className="no-items-icon">📦</div>
              <h3>No items shared yet</h3>
              <p>Be the first to share an item with your campus community!</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default SharePage;