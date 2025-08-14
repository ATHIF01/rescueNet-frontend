import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import Sidebar from '../components/Dashboard/Sidebar';


function AdminDashboard () {
  const adminLinks = [

  { name: 'Disaster Reports', path: '/admin/disasterreports' },
  { name: 'Post Alerts', path: '/admin/postalerts' },
  { name: 'Manage Users', path: '/admin/users' },
  { name: 'Donation Summary', path: '/admin/donations' },
  { name: 'Volunteer Requests', path: '/admin/volunteers' },
  { name: 'Current Activities', path: '/admin/activities' },
  { name: 'Logout', path: '/' },
];
  return (
    <div className="admin-dashboard">
      
      <Container fluid className="dashboard-container my-0 p-0">
        <Row className="m-0">
          <Col md={3} className="p-0">
            <Sidebar links={adminLinks} />
          </Col>
          <Col md={9} className="dashboard-content p-4">
            <h2 className="welcome-title mb-4">Welcome, Admin - RescueNet Panel</h2>
            
            {/* Dashboard Overview Section */}
            <div className="dashboard-overview">
              <h3 className="section-title mb-4">Dashboard Overview</h3>
              <Row>
                <Col md={3} className="mb-4">
                  <Card bg="primary" text="white" className="stat-card text-center h-100">
                    <Card.Body>
                      <Card.Title>Total Users</Card.Title>
                      <h4 className="stat-number">154</h4>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={3} className="mb-4">
                  <Card bg="warning" text="dark" className="stat-card text-center h-100">
                    <Card.Body>
                      <Card.Title>Active Disasters</Card.Title>
                      <h4 className="stat-number">12</h4>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={3} className="mb-4">
                  <Card bg="success" text="white" className="stat-card text-center h-100">
                    <Card.Body>
                      <Card.Title>Total Donations</Card.Title>
                      <h4 className="stat-number">₹50,000</h4>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={3} className="mb-4">
                  <Card bg="danger" text="white" className="stat-card text-center h-100">
                    <Card.Body>
                      <Card.Title>Blood Donors</Card.Title>
                      <h4 className="stat-number">120 Donors</h4>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </div>

            
          </Col>
        </Row>
      </Container>
      
    </div>
  );
};

export default AdminDashboard;