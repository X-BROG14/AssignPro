import React from 'react';
import './Leaderboard.css';

export default function Leaderboard() {
  return (
    <main className="leaderboard-page">
      <header className="leaderboard-header">
        <h1 className="global-title">Global Leaderboard</h1>
        <div className="global-trophy">
          <span className="trophy-icon">🏆</span>
          <h2 className="main-leaderboard-title">Global Leaderboard</h2>
          <p>Compete with the best. Top 5 performers earn verified certifications!</p>
        </div>
        
        <div className="global-stats">
          <div className="global-stat green-stat">
            <h2>15,247</h2>
            <span>Total Experts</span>
          </div>
          <div className="global-stat green-stat">
            <h2>$2.1M</h2>
            <span>Paid Out</span>
          </div>
          <div className="global-stat">
            <h2>50K+</h2>
            <span>Completed</span>
          </div>
        </div>
      </header>

      <section className="certification-program">
        <div className="program-outline">
          <div className="program-icon-wrapper">
             <span className="program-icon">🏅</span>
          </div>
          <div className="program-details">
            <h3>Verified Certification Program</h3>
            <p>Top 5 performers receive accredited certifications recognized by employers worldwide. Plus bonus rewards including Amazon gift cards, premium mentorship sessions, and exclusive merch!</p>
            <div className="program-badges">
              <span className="program-badge">Accredited Certificate</span>
              <span className="program-badge">$500 Bonus Prize</span>
              <span className="program-badge">Premium Badge</span>
              <span className="program-badge">VIP Support</span>
            </div>
          </div>
        </div>
      </section>
      
      <section className="leaderboard-data">
        <div className="time-filters">
          <button>This Week</button>
          <button>This Month</button>
          <button className="selected">All Time</button>
        </div>
        <div className="leaderboard-placeholder">
          <h3>The actual leaderboard table or list will be rendered here.</h3>
        </div>
      </section>
    </main>
  );
}