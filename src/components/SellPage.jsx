import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SellPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    productName: '',
    price: '',
    description: '',
    image: '',
    category: '',
    sellerContact: ''
  });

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
      console.log('📤 Submitting product:', formData);

      const response = await fetch('https://igdtuw-bazaar-backend1.onrender.com/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Failed to create product');
      }

      const data = await response.json();
      console.log('✅ Product created:', data);

      alert('Product listed successfully! 🎉');
      
      // Redirect to the category page
      const categoryMap = {
        'Books': 'books',
        'Electronic Devices': 'electronic-devices',
        'Dresses': 'dresses',
        'Lab Coats': 'lab-coats'
      };
      
      navigate(`/${categoryMap[formData.category]}`);
      
    } catch (error) {
      console.error('❌ Error creating product:', error);
      alert('Failed to list product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <div className="container">
        <div className="sell-form-container">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem' }}>
            List Your Item
          </h2>
          
          <form onSubmit={handleSubmit} className="sell-form">
            <div>
              <label htmlFor="productName">Product Name *</label>
              <input
                type="text"
                id="productName"
                name="productName"
                value={formData.productName}
                onChange={handleChange}
                placeholder="e.g., Physics Textbook, iPhone 13"
                required
              />
            </div>

            <div>
              <label htmlFor="price">Price (₹) *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g., 500"
                required
                min="0"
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
                <option value="Electronic Devices">Electronic Devices</option>
                <option value="Dresses">Dresses</option>
                <option value="Lab Coats">Lab Coats</option>
              </select>
            </div>

            <div>
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your item's condition, features, etc."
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
                Upload your image to a service like Imgur, ImgBB, or Cloudinary and paste the URL here
              </small>
            </div>

            <div>
              <label htmlFor="sellerContact">Contact (Email/Phone) *</label>
              <input
                type="text"
                id="sellerContact"
                name="sellerContact"
                value={formData.sellerContact}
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
              {loading ? 'Listing...' : 'List Item'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default SellPage;