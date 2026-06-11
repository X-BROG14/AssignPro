import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Profile() {
  // 1. Grab the global user memory
  const { user } = useContext(AuthContext);

  // 2. ROUTE PROTECTION: If they aren't logged in, kick them to the login page!
  if (!user) {
    return <Navigate to="/login" />;
  }

  // 3. Render the dynamic profile
  return (
    <main style={{ padding: '40px', color: 'white', maxWidth: '850px', margin: '0 auto' }}>
      
      {/* Top Profile Card */}
      <div style={{ backgroundColor: '#1a1b23', padding: '40px', borderRadius: '12px', border: '1px solid #2a2b36', display: 'flex', alignItems: 'center', gap: '25px', marginBottom: '30px' }}>
        <div style={{ width: '90px', height: '90px', backgroundColor: '#0f0f13', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '3rem', border: '2px solid #3f4050' }}>
          👨‍💻
        </div>
        <div>
          {/* Inject the dynamic username! */}
          <h1 style={{ margin: '0 0 8px 0', fontSize: '2.2rem' }}>{user.username}</h1>
          <p style={{ color: '#00ff88', margin: 0, fontSize: '1.1rem' }}>@{user.username.toLowerCase()}</p>
        </div>
      </div>

      {/* Bottom Grid */}
      <div style={{ display: 'flex', gap: '30px' }}>
        
        {/* Stats Card */}
        <div style={{ flex: 1, backgroundColor: '#1a1b23', padding: '30px', borderRadius: '12px', border: '1px solid #2a2b36' }}>
          <h3 style={{ marginBottom: '20px', borderBottom: '1px solid #2a2b36', paddingBottom: '15px', fontSize: '1.3rem' }}>Stats</h3>
          <p style={{ color: '#a0a0a0', marginBottom: '15px', fontSize: '1.05rem' }}>Completed Jobs: <strong style={{color: 'white'}}>0</strong></p>
          <p style={{ color: '#a0a0a0', fontSize: '1.05rem' }}>Global Rank: <strong style={{color: 'white'}}>Unranked</strong></p>
        </div>

        {/* Account Card */}
        <div style={{ flex: 1, backgroundColor: '#1a1b23', padding: '30px', borderRadius: '12px', border: '1px solid #2a2b36' }}>
          <h3 style={{ marginBottom: '20px', borderBottom: '1px solid #2a2b36', paddingBottom: '15px', fontSize: '1.3rem' }}>Account</h3>
          <p style={{ color: '#a0a0a0', marginBottom: '15px', fontSize: '1.05rem' }}>Username: <strong style={{color: 'white'}}>@{user.username}</strong></p>
          <p style={{ color: '#a0a0a0', fontSize: '1.05rem' }}>Account Status: <strong style={{color: '#00ff88'}}>Active</strong></p>
        </div>
        
      </div>
    </main>
  );
}

