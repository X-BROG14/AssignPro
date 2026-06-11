import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './AssignmentDetails.css'; // Add this at the top!

export default function AssignmentDetail() {
  const { id } = useParams(); // Grabs the ID from the URL
  const [assignment, setAssignment] = useState(null);
  const [bids, setBids] = useState([]);
  
  // Bid Form State
  const [bidderEmail, setBidderEmail] = useState('');
  const [proposedPrice, setProposedPrice] = useState('');
  const [deliveryDays, setDeliveryDays] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [bidStatus, setBidStatus] = useState('');

  // Fetch the assignment and its bids when the page loads
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [assignRes, bidsRes] = await Promise.all([
          fetch(`http://localhost:8000/assignments/${id}`),
          fetch(`http://localhost:8000/assignments/${id}/bids`)
        ]);
        
        if (assignRes.ok) setAssignment(await assignRes.json());
        if (bidsRes.ok) setBids(await bidsRes.json());
      } catch (err) {
        console.error("Failed to fetch data:", err);
      }
    };
    fetchData();
  }, [id]);

  const handleBidSubmit = async (e) => {
    e.preventDefault();
    setBidStatus('Submitting bid...');

    try {
      const response = await fetch(`http://localhost:8000/assignments/${id}/bids`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bidder_email: bidderEmail,
          proposed_price: parseFloat(proposedPrice),
          delivery_days: parseInt(deliveryDays),
          cover_letter: coverLetter
        })
      });

      if (response.ok) {
        setBidStatus('Bid placed successfully!');
        // Refresh the bids list
        const updatedBids = await fetch(`http://localhost:8000/assignments/${id}/bids`);
        setBids(await updatedBids.json());
        // Clear form
        setProposedPrice(''); setDeliveryDays(''); setCoverLetter('');
      } else {
        setBidStatus('Failed to place bid.');
      }
    } catch (err) {
      setBidStatus('Server error.');
    }
  };

  if (!assignment) return <h2 style={{ color: 'white', textAlign: 'center', marginTop: '50px' }}>Loading...</h2>;

  return (
    <main className="detail-page-container">
      
      {/* LEFT COLUMN */}
      <div style={{ flex: 2 }}>
        <div className="detail-card">
          <h1 style={{ fontSize: '2.5rem', marginBottom: '15px' }}>{assignment.title}</h1>
          
          <div className="detail-meta">
            <span>Category: <strong style={{color: 'white'}}>{assignment.category || 'N/A'}</strong></span>
            <span>Difficulty: <strong style={{color: 'white'}}>{assignment.difficulty || 'Medium'}</strong></span>
            <span>Budget: <strong style={{color: '#00ff88'}}>${assignment.budget}</strong></span>
          </div>
          
          <p style={{ lineHeight: '1.8', fontSize: '1.1rem', color: '#d0d0d0' }}>
            {assignment.description}
          </p>
        </div>

        <h2 style={{ marginTop: '40px', marginBottom: '20px' }}>Current Bids ({bids.length})</h2>
        {bids.length === 0 ? <p style={{ color: '#a0a0a0' }}>No bids yet. Be the first to apply!</p> : null}
        
        <div>
          {bids.map((bid) => (
            <div key={bid.id} className="existing-bid-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <strong style={{ fontSize: '1.1rem' }}>{bid.bidder_email}</strong>
                <span style={{ color: '#00ff88', fontWeight: 'bold' }}>${bid.proposed_price} in {bid.delivery_days} days</span>
              </div>
              <p style={{ color: '#a0a0a0', lineHeight: '1.5' }}>{bid.cover_letter}</p>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div style={{ flex: 1 }}>
        <div className="detail-card" style={{ position: 'sticky', top: '20px' }}>
          <h2 style={{ marginBottom: '25px', fontSize: '1.5rem' }}>Submit a Bid</h2>
          
          <form onSubmit={handleBidSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            <div>
              <label className="form-label">Your Email</label>
              <input type="email" className="form-input" value={bidderEmail} onChange={e => setBidderEmail(e.target.value)} required placeholder="expert@assignpro.com" />
            </div>
            
            <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-end' }}>
              <div style={{ flex: 1 }}>
                <label className="form-label">Price ($)</label>
                <input type="number" className="form-input" value={proposedPrice} onChange={e => setProposedPrice(e.target.value)} required min="5" placeholder="e.g. 50" />
              </div>
              <div style={{ flex: 1 }}>
                <label className="form-label">Days to Deliver</label>
                <input type="number" className="form-input" value={deliveryDays} onChange={e => setDeliveryDays(e.target.value)} required min="1" placeholder="e.g. 3" />
              </div>
            </div>
            
            <div>
              <label className="form-label">Cover Letter</label>
              <textarea className="form-input" rows="5" value={coverLetter} onChange={e => setCoverLetter(e.target.value)} required placeholder="Why are you the best expert for this assignment?" />
            </div>
            
            <button type="submit" className="bid-submit-btn">
              Place Bid
            </button>
            
            {bidStatus && (
              <p style={{ textAlign: 'center', color: bidStatus.includes('Failed') || bidStatus.includes('error') ? '#ff4444' : '#00ff88', marginTop: '10px', fontWeight: '500' }}>
                {bidStatus}
              </p>
            )}
            
          </form>
        </div>
      </div>
      
    </main>
  );
}