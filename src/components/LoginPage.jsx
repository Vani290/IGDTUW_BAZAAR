import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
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
      console.log('🔐 Attempting login:', formData.email);

      const response = await fetch('https://igdtuw-bazaar-backend1.onrender.com/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      console.log('✅ Login successful:', data);

      // Save user data to localStorage
      const userData = {
        userId: data.userId,
        userName: data.userName,
        email: formData.email
      };
      
      localStorage.setItem('user', JSON.stringify(userData));
      
      alert(`Welcome back, ${data.userName}! 🎉`);
      
      // Redirect to profile page
      navigate('/profile');
      
    } catch (error) {
      console.error('❌ Login error:', error);
      alert(`Login failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page-container">
      <div className="container">
        <div className="login-form-container">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem' }}>
            Welcome Back! 👋
          </h2>
          
          <form onSubmit={handleSubmit} className="login-form">
            <div>
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your-email@igdtuw.ac.in"
                required
              />
            </div>

            <div>
              <label htmlFor="password">Password *</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </div>

            <button 
              type="submit" 
              className="login-button"
              disabled={loading}
            >
              {loading ? 'Logging in...' : '🔐 Login'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#94a3b8' }}>
            Don't have an account?{' '}
            <Link 
              to="/signup" 
              style={{ 
                color: '#14b8a6', 
                textDecoration: 'none', 
                fontWeight: 600 
              }}
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default LoginPage;