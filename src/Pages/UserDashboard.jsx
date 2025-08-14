import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Sidebar from '../components/Dashboard/Sidebar';
import '../assets/styles/dashboard.css';



function UserDashboard  ()  {

const userLinks = [
  { name: 'My Profile', path: '/user/userprofile' },
  { name: 'Report Disaster', path: '/user/reportdisaster' },
  { name: 'My Donations', path: '/user/mydonation' },
  { name: 'Donation', path: '/user/donationoption' },
  { name: 'Live Disaster', path: '/user/livedisaster' },
  { name: 'Activities', path: '/user/resources' },
  { name: 'Volunteer Request', path: '/user/volunteerrequest' },
  {  name: 'Reviews', path:'/user/review'},
  { name: 'Logout', path: '/' },
];

const emergencyContacts = [
  { name: 'Fire Department', number: '101', icon: '🚒' },
  { name: 'Police', number: '100', icon: '👮' },
  { name: 'Ambulance', number: '102', icon: '🚑' },
  { name: 'Disaster Response', number: '108', icon: '🆘' },
  { name: 'Coast Guard', number: '1554', icon: '⚓' },
];

const upcomingEvents = [
  { title: 'Disaster Preparedness Workshop', date: 'May 10, 2025', location: 'Community Center' },
  { title: 'First Aid Training', date: 'May 15, 2025', location: 'Memorial Hospital' },
  { title: 'Volunteer Coordination Meeting', date: 'May 20, 2025', location: 'Online' }
];

const resources = [
  { title: 'Evacuation Guidelines', type: 'PDF', size: '1.2 MB' },
  { title: 'Emergency Kit Checklist', type: 'PDF', size: '0.8 MB' },
  { title: 'Family Disaster Plan Template', type: 'DOCX', size: '1.5 MB' },
  { title: 'Flood Safety Tips', type: 'PDF', size: '2.1 MB' }
];

return(
  <>
<Container fluid className="p-0">
    <Row className="g-0">
      <Col md={3}>
        <Sidebar links={userLinks} />
      </Col>
      <Col md={9} className="p-4">
        <h2 className="fw-bold mb-4">Welcome to RescueNet!</h2>
       
        

        {/* --- START of appended UI --- */}
        <div className="dashboard-content mt-5">
          {/* Quick Stats */}
          <div className="stats-container">
            <div className="stat-card">
              <div className="stat-icon">🌍</div>
              <div className="stat-info">
                <h3>5</h3>
                <p>Active Disasters</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💰</div>
              <div className="stat-info">
                <h3>₹1,500</h3>
                <p>Your Donations</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⏱️</div>
              <div className="stat-info">
                <h3>12 hrs</h3>
                <p>Volunteer Hours</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🙋</div>
              <div className="stat-info">
                <h3>3</h3>
                <p>Reported Issues</p>
              </div>
            </div>
          </div>

          {/* Live Disaster Updates */}
          <div className="section mt-5">
            <div className="section-header">
              <h3>Live Disaster Updates</h3>
            </div>
            <div className="disaster-updates">
              <div className="disaster-card">
                <div className="disaster-severity high">High</div>
                <h4>Flood in Mumbai 🌊</h4>
                <p>Heavy rains causing flooding in suburban areas. 13 relief camps set up.</p>
                <div className="disaster-footer">
                  <span className="disaster-location">📍 Mumbai, Maharashtra</span>
                  <button className="action-btn">View Details</button>
                </div>
              </div>
              <div className="disaster-card">
                <div className="disaster-severity critical">Critical</div>
                <h4>Wildfire in California 🔥</h4>
                <p>Major wildfire spreading across northern California. Evacuation orders issued.</p>
                <div className="disaster-footer">
                  <span className="disaster-location">📍 Northern California, USA</span>
                  <button className="action-btn">View Details</button>
                </div>
              </div>
              <div className="disaster-card">
                <div className="disaster-severity medium">Medium</div>
                <h4>Cyclone Warning in Tamil Nadu 🌀</h4>
                <p>Cyclone warning for coastal Tamil Nadu. Fishermen advised to stay ashore.</p>
                <div className="disaster-footer">
                  <span className="disaster-location">📍 Tamil Nadu, India</span>
                  <button className="action-btn">View Details</button>
                </div>
              </div>
            </div>
          </div>

          {/* Donation Options */}
          <div className="section mt-5">
            <div className="section-header">
              <h3>Make a Difference</h3>
            </div>
            <div className="donation-options">
              <div className="donation-card">
                <div className="donation-icon">💰</div>
                <h4>Donate Money</h4>
                <p>Support operations, food, shelter, and medicine.</p>
                <button className="donation-btn money">Donate Now</button>
              </div>
              <div className="donation-card">
                <div className="donation-icon">🩸</div>
                <h4>Donate Blood</h4>
                <p>Urgent need for blood for victims.</p>
                <button className="donation-btn blood">Donate Now</button>
              </div>
              <div className="donation-card">
                <div className="donation-icon">👕</div>
                <h4>Donate Supplies</h4>
                <p>Clothes, food, blankets and essentials.</p>
                <button className="donation-btn supplies">Donate Now</button>
              </div>
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="section mt-5">
            <div className="section-header">
              <h3>Emergency Contacts</h3>
            </div>
            <div className="emergency-contacts">
              {emergencyContacts.map((contact, index) => (
                <div className="emergency-contact-card" key={index}>
                  <div className="contact-icon">{contact.icon}</div>
                  <div className="contact-details">
                    <h4>{contact.name}</h4>
                    <p className="contact-number">{contact.number}</p>
                  </div>
                  <button className="call-btn">Call</button>
                </div>
              ))}
            </div>
          </div>

          

          {/* Resources */}
          <div className="section mt-5">
            <div className="section-header">
              <h3>Resources & Downloads</h3>
            </div>
            <div className="resources-container">
              {resources.map((resource, index) => (
                <div className="resource-card" key={index}>
                  <div className="resource-icon">📄</div>
                  <div className="resource-details">
                    <h4>{resource.title}</h4>
                    <p>{resource.type} • {resource.size}</p>
                  </div>
                  <button className="download-btn">Download</button>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* --- END of appended UI --- */}
      </Col>
    </Row>
  </Container>
  </>
)
  
};

export default UserDashboard;
