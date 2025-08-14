import React, { useState } from 'react';
import '../../assets/styles/liveDisaster.css';



function LiveDisasters  ()  {
  const disasterUpdates = [
  {
    title: 'Flood in Mumbai 🌊',
    severity: 'High',
    description: 'Heavy rains causing flooding in suburban areas. 13 relief camps set up. Stay cautious as more rain expected in the next 24 hours.',
    location: 'Mumbai, Maharashtra',
    updatedAt: '10 minutes ago',
    affectedPeople: '~4,500',
    resources: ['Water', 'Food', 'Medical Aid']
  },
  {
    title: 'Wildfire in California 🔥',
    severity: 'Critical',
    description: 'Major wildfire spreading across northern California. Evacuation orders issued for 3 counties. Fire crews working to contain the spread.',
    location: 'Northern California, USA',
    updatedAt: '30 minutes ago',
    affectedPeople: '~12,000',
    resources: ['Evacuation Centers', 'Medical Aid', 'Fire Response']
  },
  {
    title: 'Cyclone Warning in Tamil Nadu 🌀',
    severity: 'Medium',
    description: 'Meteorological department has issued cyclone warning for coastal Tamil Nadu. Fishermen advised not to venture into sea.',
    location: 'Tamil Nadu, India',
    updatedAt: '2 hours ago',
    affectedPeople: 'Preventive',
    resources: ['Early Warning', 'Evacuation Plan']
  },
  {
    title: 'Earthquake in Japan 🏚️',
    severity: 'High',
    description: 'A 6.2 magnitude earthquake struck off the coast of Japan. Tsunami warnings issued for coastal regions. Residents advised to move to higher ground.',
    location: 'Eastern Coast, Japan',
    updatedAt: '15 minutes ago',
    affectedPeople: 'Assessment ongoing',
    resources: ['Search & Rescue', 'Medical', 'Temporary Shelter']
  },
];
  const [filter, setFilter] = useState('all');
  
  const filteredDisasters = filter === 'all' 
    ? disasterUpdates 
    : disasterUpdates.filter(disaster => 
        disaster.severity.toLowerCase() === filter.toLowerCase()
      );

  return (
    <div className="live-disasters-section mb-5">
      
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="d-flex align-items-center">
          <h3 className="mb-0">Live Disaster Updates</h3>
          <div className="status-indicator ml-2"></div>
        </div>
        <div className="d-flex align-items-center">
          <div className="filter-buttons mr-2">
            <button 
              className={`btn btn-sm mr-1 ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={`btn btn-sm mr-1 ${filter === 'critical' ? 'btn-danger' : 'btn-outline-danger'}`}
              onClick={() => setFilter('critical')}
            >
              Critical
            </button>
            <button 
              className={`btn btn-sm ${filter === 'high' ? 'btn-warning' : 'btn-outline-warning'}`}
              onClick={() => setFilter('high')}
            >
              High
            </button>
          </div>

        </div>
      </div>
      
      <div className="row g-3">
        {filteredDisasters.map((disaster, index) => (
          <div className="col-md-4 mb-3" key={index}>
            <div className={`card h-100 disaster-card ${disaster.severity.toLowerCase()}`}>
              <div className="card-body">
                <span className={`badge ${disaster.severity === 'Critical' ? 'bg-danger' : 
                                          disaster.severity === 'High' ? 'bg-warning' : 
                                          'bg-info'} text-uppercase`}>
                  {disaster.severity}
                </span>
                <h5 className="card-title mt-2">{disaster.title}</h5>
                <p className="card-text">{disaster.description}</p>
                
                <div className="disaster-stats d-flex flex-wrap">
                  <div className="stat-item mr-3">
                    <small className="text-muted">Affected</small>
                    <div className="stat-value">{disaster.affectedPeople}</div>
                  </div>
                  <div className="stat-item">
                    <small className="text-muted">Updated</small>
                    <div className="stat-value">{disaster.updatedAt}</div>
                  </div>
                </div>

                <div className="resources-needed mt-2">
                  <small className="text-muted d-block mb-1">Resources Needed:</small>
                  <div className="d-flex flex-wrap">
                    {disaster.resources.map((resource, i) => (
                      <span key={i} className="resource-tag">{resource}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="card-footer d-flex justify-content-between align-items-center">
                <span className="text-muted">📍 {disaster.location}</span>
                </div>
                <button className="btn btn-sm btn-primary">View Details</button>
              
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveDisasters;