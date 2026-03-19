// src/components/SignupPage.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (event) => {
    event.preventDefault();

    const userData = { name, email, password };

    try {
      const response = await fetch('https://igdtuw-bazaar-backend1.onrender.com/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (response.ok) {
        alert('Signup successful! Please log in.');
        // Navigate to the login page (which we will build next)
        navigate('/login'); 
      } else {
        alert(`Signup failed: ${data.message}`);
      }
    } catch (error) {
      alert('Network error: Could not connect to the server.');
      console.error('Signup Network Error:', error);
    }
  };

  return (
    <main>
      <div className="container sell-form-container">
        <h1 className="page-title">Create Account</h1>
        <form onSubmit={handleSignup} className="sell-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label htmlFor="email">IGDTUW Email</label>
            <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="submit-button">Sign Up</button>
        </form>
        <p style={{textAlign: 'center', marginTop: '1rem'}}>
          Already have an account? <span onClick={() => navigate('/login')} style={{color: '#24a9a3', cursor: 'pointer', fontWeight: 'bold'}}>Log in here</span>
        </p>
      </div>
    </main>
  );
}

export default SignupPage;