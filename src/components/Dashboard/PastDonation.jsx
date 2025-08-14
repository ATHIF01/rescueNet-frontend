import React, { useState } from 'react';
import '../../assets/styles/mydonation.css';
import { FaHeartbeat, FaHandHoldingHeart, FaBoxOpen, FaSearch, FaFilter, FaDownload } from 'react-icons/fa';



function PastDonation () {
  const sampleDonations = [
  {
    id: 1,
    type: 'Blood',
    amount: 'A+',
    date: '2025-04-10',
    status: 'Completed',
    organization: 'City Blood Bank',
    impact: 'Could help save up to 3 lives',
    icon: <FaHeartbeat />,
  },
  {
    id: 2,
    type: 'Money',
    amount: '₹2,000',
    date: '2025-04-18',
    status: 'Pending',
    organization: 'Disaster Relief Fund',
    impact: 'Contributes to emergency supplies',
    icon: <FaHandHoldingHeart />,
  },
  {
    id: 3,
    type: 'Item',
    amount: 'Blankets x5',
    date: '2025-04-22',
    status: 'Completed',
    organization: 'Winter Relief Project',
    impact: 'Helps 5 homeless individuals',
    icon: <FaBoxOpen />,
  },
  {
    id: 4,
    type: 'Money',
    amount: '₹5,000',
    date: '2025-03-15',
    status: 'Completed',
    organization: 'Education For All',
    impact: 'Provides books for 10 children',
    icon: <FaHandHoldingHeart />,
  },
  {
    id: 5,
    type: 'Blood',
    amount: 'O-',
    date: '2025-02-28',
    status: 'Completed',
    organization: 'Regional Medical Center',
    impact: 'Rare blood type for emergencies',
    icon: <FaHeartbeat />,
  }
];
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');
  const [expanded, setExpanded] = useState(null);

  // Filter donations based on search term and filter type
  const filteredDonations = sampleDonations.filter(donation => {
    const matchesSearch = 
      donation.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donation.organization.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filter === 'All') return matchesSearch;
    return matchesSearch && donation.type === filter;
  });

  // Handle card click to expand/collapse details
  const handleCardClick = (id) => {
    setExpanded(expanded === id ? null : id);
  };

  // Generate certificate function (placeholder)
  const generateCertificate = (donation) => {
    alert(`Certificate for ${donation.type} donation made on ${donation.date} will be generated.`);
  };

  return (
    <div className="my-donations-section mb-5">
      <div className="donations-header">
        <h3 className="section-title">My Donations</h3>
        <div className="donation-summary">
          <div className="stat">
            <span className="stat-value">{sampleDonations.length}</span>
            <span className="stat-label">Total Donations</span>
          </div>
          <div className="stat">
            <span className="stat-value">₹7,000</span>
            <span className="stat-label">Total Amount</span>
          </div>
        </div>
      </div>

      <div className="donations-controls">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input 
            type="text" 
            placeholder="Search donations..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-controls">
          <FaFilter className="filter-icon" />
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Blood">Blood</option>
            <option value="Money">Money</option>
            <option value="Item">Items</option>
          </select>
        </div>
      </div>

      <div className="donation-list">
        {filteredDonations.length > 0 ? (
          filteredDonations.map((donation) => (
            <div 
              key={donation.id} 
              className={`donation-card ${expanded === donation.id ? 'expanded' : ''}`}
              onClick={() => handleCardClick(donation.id)}
            >
              <div className="icon">{donation.icon}</div>
              <div className="details">
                <div className="main-details">
                  <h5>{donation.type}</h5>
                  <p><strong>Amount:</strong> {donation.amount}</p>
                  <p><strong>Date:</strong> {donation.date}</p>
                  <p><strong>Status:</strong> <span className={`status ${donation.status.toLowerCase()}`}>{donation.status}</span></p>
                </div>
                
                {expanded === donation.id && (
                  <div className="expanded-details">
                    <p><strong>Organization:</strong> {donation.organization}</p>
                    <p><strong>Impact:</strong> {donation.impact}</p>
                    {donation.status === 'Completed' && (
                      <button 
                        className="certificate-button"
                        onClick={(e) => {
                          e.stopPropagation();
                          generateCertificate(donation);
                        }}
                      >
                        <FaDownload /> Download Certificate
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="no-donations">
            <p>No donations found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PastDonation;