import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
    const platformFeatures = [
    "🤖 AI-Powered Pricing",
    "🔒 Secure Bidding",
    "🏆 Global Leaderboard",
    "⚡ Instant Payouts",
    "👨‍💻 Verified Experts",
    "📈 Skill Tracking",
    "🤝 Peer-to-Peer Marketplace"
  ];
  return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', paddingTop: '80px' }}>
      
      {/* THE MISSING WRAPPER: This class forces the side-by-side layout! */}
      <div className="hero-split">
        
        {/* LEFT SIDE: Text and Buttons */}
        <div className="hero-content" style={{ flex: 1 }}>
          <div className="status-badge">
            <span className="rocket">🚀</span> Where Students Earn While They Learn
          </div>

          <h1 className="hero-title">
            Complete<br />Assignments. Earn<br />Recognition.
          </h1>

          <p className="hero-subtitle">
            Join the premier marketplace for student assignments.
            Climb the leaderboard, earn certifications, and get rewarded
            for your expertise.
          </p>

          <div style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
            {/* The Browse Assignments Button */}
            <Link to="/browse" className="btn-primary">
              Browse Assignments
            </Link>
            {/* The View Leaderboard Button */}
            <Link to="/leaderboard" className="btn-secondary">
              View Leaderboard
            </Link>
          </div>
        </div>

        {/* RIGHT SIDE: Visual Image */}
        {/* Notice we removed marginLeft: 40px because hero-split handles the gap! */}
        <div className="hero-visual" style={{ flex: 1, position: 'relative' }}>
          <div className="image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1456406644174-8ddd4cd52a06?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Study desk" 
              className="featured-image" 
              style={{ width: '100%', borderRadius: '16px', display: 'block' }}
            />
            {/* The Floating 15K+ Stat Badge */}
            <div className="floating-stat" style={{ position: 'absolute', bottom: '-20px', left: '-20px', backgroundColor: '#00ff88', color: 'black', padding: '15px 25px', borderRadius: '12px', fontWeight: 'bold' }}>
              👥 15K+ Active Experts
            </div>
          </div>
        </div>

      </div> 
        
        <section className="about-section">
        <div className="about-header">
          <h2>About AssignPro</h2>
          <p>The premier marketplace connecting students with verified academic experts.</p>
        </div>
        
        <div className="about-grid">
          <div className="about-card">
            <h3>🎓 For Students</h3>
            <p>Get unstuck fast. Post your complex assignments and let verified experts guide you to the solution, ensuring you understand the core concepts.</p>
          </div>
          
          <div className="about-card">
            <h3>💡 For Experts</h3>
            <p>Monetize your knowledge. Browse available assignments, submit competitive bids, and earn money while reinforcing your own skills.</p>
          </div>
          
          <div className="about-card">
            <h3>🛡️ Our Guarantee</h3>
            <p>We provide a secure escrow system, verified user reviews, and an active moderation team to ensure a fair and safe marketplace for everyone.</p>
          </div>
        </div>
      </section>
    </main>
  );
}        


