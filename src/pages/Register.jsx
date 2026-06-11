import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css'; // Reusing your existing styles

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setStatusMessage('Creating account...');

    try {
      const response = await fetch('http://localhost:8000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatusMessage('Account created! Redirecting to login...');
        setTimeout(() => navigate('/login'), 2000); // Sends them to login after 2 seconds
      } else {
        setStatusMessage(data.detail || 'Registration failed.');
      }
    } catch (error) {
      console.error("Error:", error);
      setStatusMessage('Server error. Is the backend running?');
    }
  };

  return (
    <main className="login-page">
      <div className="login-container">
        <h2>Join AssignPro</h2>
        <p className="login-subtitle">Create an account to start bidding on assignments.</p>
        
        <form onSubmit={handleRegister} className="login-form">
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email"
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              placeholder="e.g., alex.smith@email.com"
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="password">Create Password</label>
            <input 
              type="password" 
              id="password"
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="login-submit-btn">Register</button>
        </form>

        {statusMessage && <p className="status-message">{statusMessage}</p>}
        
        <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.9rem' }}>
          Already have an account? <Link to="/login" style={{ color: '#ffb800' }}>Log in here</Link>
        </p>
      </div>
    </main>
  );
}