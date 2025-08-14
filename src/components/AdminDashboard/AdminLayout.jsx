import React, { useState } from 'react';
import '../../assets/styles/adminDasboard.css';
import Sidebar from '../Dashboard/Sidebar';
import CurrentActivities from './CurrentActivites';
import DisasterReports from './DisasterReport';
import DonationSummary from './DonationSummary';
import ManageUsers from './ManageUser';
import PostAlerts from './PostAlert';
import VolunteerRequests from './VolunteerRequest';




function AdminLayout  ()  {
    const [activeSection, setActiveSection] = useState('dashboard');

    return (
        <div className="dashboard-container">

            <Sidebar active={activeSection} onSelect={setActiveSection} />
            <div className="main-content">
                <DashboardHeader />
                {activeSection === 'dashboard' && (
                    <>
                        <CurrentActivities />
                        <DisasterReports />
                        <DonationSummary />
                        <ManageUsers />
                        <PostAlerts />
                        <VolunteerRequests />

                    </>
                )}
                {/* Add conditional rendering for other sections if needed */}
            </div>
        </div>
    );
};

export default AdminLayout;
