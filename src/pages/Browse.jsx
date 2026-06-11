import React, { useState, useEffect } from 'react';
import './Browse.css'; 
import { useNavigate } from 'react-router-dom';

export default function Browse() {
  const [assignments, setAssignments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
    const navigate = useNavigate(); // <-- MOVE IT HERE

  // Fetch data when the component mounts
  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const response = await fetch('http://localhost:8000/assignments');
        if (!response.ok) {
          throw new Error('Failed to fetch assignments');
        }
        const data = await response.json();
        
        // Reverse the array so the newest assignments show up first!
        setAssignments(data.reverse()); 
      } catch (err) {
        console.error("Error fetching data:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAssignments();
  }, []);

  return (
    <main className="browse-page" style={{ padding: '40px', color: 'white' }}>
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Browse Assignments</h1>
        <p style={{ color: '#a0a0a0' }}>Find the perfect assignment to showcase your skills.</p>
      </header>

      {/* Loading & Error States */}
      {isLoading && <p style={{ color: '#ffb800' }}>Loading live assignments...</p>}
      {error && <p style={{ color: '#ff4444' }}>Error: {error}</p>}

      {/* The Dynamic Assignment Grid */}
      <section className="assignments-grid">
        
        {!isLoading && assignments.length === 0 && (
          <p style={{ color: '#a0a0a0' }}>No assignments posted yet. Be the first!</p>
        )}

        {assignments.map((assignment) => (
          <div key={assignment.id} className="assignment-card" style={{
            backgroundColor: '#1a1b23',
            padding: '25px',
            borderRadius: '12px',
            border: '1px solid #2a2b36',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                <span style={{ 
                  backgroundColor: 'rgba(0, 255, 136, 0.1)', 
                  color: '#00ff88', 
                  padding: '4px 10px', 
                  borderRadius: '20px', 
                  fontSize: '0.8rem' 
                }}>New</span>
              </div>
              
              <h3 style={{ fontSize: '1.2rem', marginBottom: '10px' }}>{assignment.title}</h3>
              <p style={{ color: '#a0a0a0', fontSize: '0.9rem', marginBottom: '20px', lineHeight: '1.5' }}>
                {assignment.description}
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
              <span style={{ color: '#00ff88', fontSize: '1.2rem', fontWeight: 'bold' }}>
                ${assignment.budget}
              </span>
              <button style={{
                backgroundColor: '#00ff88',
                color: '#000',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '8px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }} onClick={() => navigate(`/assignments/${assignment.id}`)}>
                View Details
              </button>
            </div>
          </div>
        ))}
        
      </section>
    </main>
  );

}
