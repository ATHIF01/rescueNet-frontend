import React from 'react';
import { Button } from 'react-bootstrap';
import '../../assets/styles/dashboardheader.css';

function DashboardHeader ()  {
  // In a real app, you'd fetch this from auth context or props
  const userName = 'John Doe';

  return (
    <div className="dashboard-header d-flex justify-content-between align-items-center p-3 mb-3 border-bottom">
      <div>
        <h4>Welcome, <strong>{userName}</strong> 👋</h4>
        <p className="text-muted">Stay safe and stay informed.</p>
      </div>
      <div>
        <Button variant="outline-danger">Logout</Button>
      </div>
    </div>
  );
};

export default DashboardHeader;
