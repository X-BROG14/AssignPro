import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';

// Import your page components
import Home from './pages/Home';
import Browse from './pages/Browse';
import Leaderboard from './pages/Leaderboard';
import Profile from './pages/Profile';
import PostAssignment from './pages/PostAssignment';
import Login from './pages/Login';
import Register from './pages/Register';
import Bid from './pages/Bid';
import logoIcon from './assets/3.ico';
import AssignmentDetails from './pages/AssignmentDetails';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

function App() {
  const { user, logout } = useContext(AuthContext);
  return (
    <div className="app-container">
      
        {/* Navigation Bar */}
        <nav className="navbar">
  {/* Logo Area */}
<div className="logo">
  <Link to="/">
    <img src={logoIcon} alt="logo" style={{ width: '35px', height: '35px', marginRight: '7px', verticalAlign: 'middle' }} />
    AssignPro
  </Link>
</div>

  {/* Center Links */}
  <div className="nav-links">
    <Link to="/">Home</Link>
    <Link to="/browse">Browse</Link>
    <Link to="/bid">Bid</Link>
    <Link to="/leaderboard">Leaderboard</Link>
    <Link to="/profile">Profile</Link>
  </div>

  {/* Right Side Actions */}
        <div className="nav-actions">
          {user ? (
            /* WHAT TO SHOW WHEN LOGGED IN */
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <span style={{ color: 'white', fontWeight: 'bold', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                👨‍💻 {user.username}
              </span>
              <button 
                onClick={logout} 
                style={{ background: 'transparent', color: '#ff4444', border: '1px solid #ff4444', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                Logout
              </button>
            </div>
          ) : (
            /* WHAT TO SHOW WHEN LOGGED OUT */
            <>
              <Link to="/login" className="login-nav-link" style={{ marginRight: '15px', color: 'white', textDecoration: 'none' }}>Log In</Link>
              <Link to="/register" className="login-nav-link">Sign Up</Link>
            </>
          )}
          
          <Link to="/post" className="btn-primary" style={{ marginLeft: '15px' }}>Post Assignment</Link>
        </div>
</nav>

        {/* Route Configuration */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/post" element={<PostAssignment />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/Bid" element={<Bid />} />
          <Route path="/assignments/:id" element={<AssignmentDetails />} />
        </Routes>
      
    </div>
  );
}

export default App;
