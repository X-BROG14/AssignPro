import React, { useState, useContext } from 'react';
import './Login.css';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setStatusMessage('Logging in...');

    try {
      const response = await fetch('http://localhost:8000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // CATCH THE TOKEN AND SAVE IT TO GLOBAL STATE!
        login(data.access_token, data.username || "User"); 
        
        setStatusMessage('Login Successful! Redirecting...');
        setTimeout(() => {
          navigate('/'); // Send them to the homepage
        }, 1500);
      } else {
        setStatusMessage(data.detail || 'Login failed. Please try again.');
      }
    } catch (error) {
      console.error("Error connecting to backend:", error);
      setStatusMessage('Server error. Is the backend running?');
    } 
  };

  return (
    <main className="login-page">
      <div className="login-container">
        <h2>Welcome Back to AssignPro</h2>
        <p className="login-subtitle">Log in to bid on assignments and track your stats.</p>
        
        <form onSubmit={handleLogin} className="login-form">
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
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="........"
            />
          </div>
          
          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        {statusMessage && (
          <p style={{ marginTop: '15px', textAlign: 'center', color: statusMessage.includes('failed') || statusMessage.includes('error') ? '#ff4444' : '#00ff88' }}>
            {statusMessage}
          </p>
        )}

        <p style={{ marginTop: '20px', textAlign: 'center', color: '#a0a0a0', fontSize: '0.9rem' }}>
          Don't have an account? <Link to="/register" style={{ color: '#ffb800', textDecoration: 'none' }}>Register here</Link>
        </p>
      </div>
    </main>
  );
}