import React from 'react';
import '../../assets/styles/statsOverview.css';

const stats = [
  { icon: '🌍', label: 'Active Disasters', value: 5 },
  { icon: '💰', label: 'Your Donations', value: '₹1,500' },
  { icon: '⏱️', label: 'Volunteer Hours', value: '12 hrs' },
  { icon: '🙋', label: 'Reported Issues', value: 3 },
];

function StatsOverview ()  {
  return (
    <div className="stats-overview d-flex flex-wrap gap-3 mb-4">
      {stats.map((stat, index) => (
        <div className="stat-card p-3 shadow-sm rounded text-center" key={index}>
          <div className="stat-icon fs-1">{stat.icon}</div>
          <h4 className="mt-2">{stat.value}</h4>
          <p className="text-muted mb-0">{stat.label}</p>
        </div>
      ))}
    </div>
  );
};

export default StatsOverview;
