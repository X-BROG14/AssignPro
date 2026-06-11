import React, { useState } from 'react';
import './PostAssignment.css';

export default function PostAssignment() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  
  const [statusMessage, setStatusMessage] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false); // Tracks loading state for the AI button

  // --- NEW MAGIC FUNCTION ---
  const handleMagicFill = async () => {
    if (!description || description.length < 10) {
      setStatusMessage('Please write a slightly longer description first!');
      return;
    }

    setIsAnalyzing(true);
    setStatusMessage('🧠 AI is analyzing your assignment...');

    try {
      const response = await fetch('http://localhost:8000/analyze-assignment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description }),
      });

      const result = await response.json();

      if (response.ok) {
        // Auto-fill the fields with the AI's suggestions
        setCategory(result.data.category);
        setDifficulty(result.data.difficulty);
        setBudget(result.data.suggested_budget);
        setStatusMessage('✨ Magic fill complete! Review the suggestions below.');
      } else {
        setStatusMessage(result.detail || 'Magic fill failed.');
      }
    } catch (error) {
      setStatusMessage('Error connecting to the AI server.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // --- EXISTING SUBMIT FUNCTION ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage('Posting assignment...');

    try {
      // Don't forget to add category and difficulty to your final POST request!
      const response = await fetch('http://localhost:8000/assignments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          title, 
          description, 
          category,
          difficulty,
          budget: parseFloat(budget) 
        }),
      });

      if (response.ok) {
        setStatusMessage('Success! Your assignment is live.');
        setTitle(''); setDescription(''); setBudget(''); setCategory(''); setDifficulty('Medium');
      }
    } catch (error) {
      setStatusMessage('Server error.');
    }
  };

  return (
    <main className="post-assignment-page">
      {/* Header and Feature cards stay exactly the same... */}
      <header className="post-header">
        <h1 className="post-title">Post an Assignment</h1>
        <p className="post-subtitle">Get expert help. Use our AI assistant to determine fair pricing.</p>
      </header>

      <section className="assignment-form-section">
        <div className="form-container">
          <h2>Assignment Details</h2>
          
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="title">Assignment Title</label>
              <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>

            <div className="input-group" style={{ position: 'relative' }}>
              <label htmlFor="description">Detailed Description</label>
              <textarea 
                id="description" rows="6" value={description} 
                onChange={(e) => setDescription(e.target.value)} required 
                placeholder="Paste your assignment prompt here..."
              />
              
              {/* THE MAGIC BUTTON */}
              <button 
                type="button" 
                onClick={handleMagicFill}
                disabled={isAnalyzing}
                style={{
                  position: 'absolute', right: '10px', bottom: '10px',
                  backgroundColor: '#1a1b23', color: '#00ff88', border: '1px solid #00ff88',
                  padding: '8px 12px', borderRadius: '6px', cursor: 'pointer',
                  fontWeight: 'bold', display: 'flex', gap: '8px', alignItems: 'center'
                }}
              >
                {isAnalyzing ? 'Thinking...' : '✨ Magic Fill'}
              </button>
            </div>

            {/* Displaying the AI's results */}
            <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
              <div className="input-group" style={{ flex: 1 }}>
                <label>Category</label>
                <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g., Python" />
              </div>
              <div className="input-group" style={{ flex: 1 }}>
                <label>Difficulty</label>
                <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#0f0f13', color: 'white', border: '1px solid #2a2b36' }}>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
              <div className="input-group" style={{ flex: 1 }}>
                <label>Budget ($)</label>
                <input type="number" value={budget} onChange={(e) => setBudget(e.target.value)} required />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%' }}>Publish Assignment</button>
          </form>

          {statusMessage && <p style={{ marginTop: '15px', textAlign: 'center', color: '#ffb800' }}>{statusMessage}</p>}
        </div>
      </section>
    </main>
  );
}
