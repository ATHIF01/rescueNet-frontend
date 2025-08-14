import React, { useState } from 'react';


import StatsOverview from './StatsOverview';

import DonationOptions from './DonationOptions';
import ReportDisaster from './ReportDisaster';
import Resources from './Resources';
import '../../assets/styles/dashboard.css';

import DashboardHeader from './DashboardHeader';
import LiveDisasters from './LiveDisasters';
import EmergencyContact from './EmergencyContact';
import PastDonation from './PastDonation';
import Sidebar from './Sidebar';
import UserVolunteerRequest from './UserVolunteerRequest';
import UserReview from './UserReview';


function DashboardLayout ()  {
  const [activeSection, setActiveSection] = useState('dashboard');

  return (
    <div className="dashboard-container">
        
      <Sidebar active={activeSection} onSelect={setActiveSection} />
      <div className="main-content">
        <DashboardHeader/>
        {activeSection === 'dashboard' && (
          <>
            <StatsOverview/>
            <LiveDisasters/>
            <DonationOptions/>
            <ReportDisaster/>
            <EmergencyContact/>
            <Resources/>
            <PastDonation/>
            <UserVolunteerRequest/>
           <UserReview/>
          </>
        )}
        {/* Add conditional rendering for other sections if needed */}
      </div>
    </div>
  );
};

export default DashboardLayout;
