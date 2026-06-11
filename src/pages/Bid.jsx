import React, { useState } from 'react';
import './Bid.css'; // Make sure this path correctly targets your stylesheet

const initialBids = [
  {
    id: 1,
    title: "Statistical Models in R",
    category: "Statistics",
    status: "Bidding Active",
    statusClass: "status-active",
    description: "Apply complex statistical methods and create regression models for a provided dataset. Must include clear documentation.",
    budget: "$400 - $700",
    deadline: "Nov 5, 2026",
    submittedBids: 18
  },
  {
    id: 2,
    title: "UX Research & Case Study",
    category: "Design",
    status: "New",
    statusClass: "status-new",
    description: "Conduct user testing on a new app feature and write a detailed usability case study. Requires interview synthesis.",
    budget: "$250 - $500",
    deadline: "Nov 1, 2026",
    submittedBids: 8
  },
  {
    id: 3,
    title: "International Law Essay",
    category: "Law",
    status: "Closing Soon",
    statusClass: "status-closing",
    description: "Write a 2000-word analysis of a recent international maritime law case. Focus on implications for trade.",
    budget: "$350 - $600",
    deadline: "Nov 12, 2026",
    submittedBids: 15
  }
];

export default function BidPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All Subjects');

  // Interactive filtering logic
  const filteredBids = initialBids.filter(bid => {
    const matchesSearch = bid.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          bid.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === 'All Subjects' || bid.category === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  return (
    <div className="bid-page-container">
      <div className="bid-page-wrapper">
        
        <h1 className="bid-page-title">
          Current Bidding Opportunities
        </h1>

        {/* Filter Controls Header */}
        <div className="filters-bar">
          <div className="filter-dropdown-group">
            <label className="filter-label">Filter by Subject:</label>
            <select 
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="filter-select"
            >
              <option value="All Subjects">All Subjects</option>
              <option value="Statistics">Statistics</option>
              <option value="Design">Design</option>
              <option value="Law">Law</option>
            </select>
          </div>

          <div className="search-box-wrapper">
            <input 
              type="text" 
              placeholder="Search assignments..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="search-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Card Listing Stack */}
        <div className="cards-stack">
          {filteredBids.length > 0 ? (
            filteredBids.map((bid) => (
              <div key={bid.id} className="bid-card">
                
                <div className="card-header">
                  <div className="card-header-left">
                    <span className={`status-badge ${bid.statusClass}`}>
                      {bid.status}
                    </span>
                    <h2 className="card-title">{bid.title}</h2>
                  </div>
                  <span className="category-tag">{bid.category}</span>
                </div>

                <p className="card-description">{bid.description}</p>

                <div className="card-footer">
                  <div className="metrics-row">
                    <div>
                      <div className="metric-item-label">Budget</div>
                      <p className="metric-item-value">{bid.budget}</p>
                    </div>
                    <div>
                      <div className="metric-item-label">Deadline</div>
                      <p className="metric-item-value">{bid.deadline}</p>
                    </div>
                    <div>
                      <div className="metric-item-label">Submitted Bids</div>
                      <p className="metric-item-value">{bid.submittedBids}</p>
                    </div>
                  </div>

                  <button className="submit-bid-btn">
                    Submit Bid
                  </button>
                </div>

              </div>
            ))
          ) : (
            <div className="no-results">
              No assignments found matching your criteria.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}