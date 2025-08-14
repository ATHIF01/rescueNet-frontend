import React from 'react';
import { Row, Col, Card, Button, Badge } from 'react-bootstrap';
import'../../assets/styles/admin/volunteerrequest.css'
function VolunteerRequests ()  {
  return (
    <div>
      <h2 className="mb-4">Volunteer Requests</h2>
      
      <Row>
        <Col md={6}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Neha Sharma</Card.Title>
              <Card.Subtitle className="mb-2 text-muted">Kerala Flood Relief</Card.Subtitle>
              <Card.Text>
                <Badge bg="info" className="me-2">Medical Support</Badge>
                <Badge bg="secondary">3 Years Experience</Badge>
              </Card.Text>
              <Card.Text>Wants to help in Kerala Flood relief operations.</Card.Text>
              <Button variant="primary" className="me-2">Approve</Button>
              <Button variant="outline-secondary">Contact</Button>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Rajesh Kumar</Card.Title>
              <Card.Subtitle className="mb-2 text-muted">Bihar Flood Relief</Card.Subtitle>
              <Card.Text>
                <Badge bg="success" className="me-2">Rescue Operations</Badge>
                <Badge bg="secondary">5 Years Experience</Badge>
              </Card.Text>
              <Card.Text>Experienced in boat rescue and emergency services.</Card.Text>
              <Button variant="primary" className="me-2">Approve</Button>
              <Button variant="outline-secondary">Contact</Button>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Priya Singh</Card.Title>
              <Card.Subtitle className="mb-2 text-muted">General Volunteer</Card.Subtitle>
              <Card.Text>
                <Badge bg="warning" className="me-2">Food Distribution</Badge>
                <Badge bg="secondary">1 Year Experience</Badge>
              </Card.Text>
              <Card.Text>Wants to help with food preparation and distribution.</Card.Text>
              <Button variant="primary" className="me-2">Approve</Button>
              <Button variant="outline-secondary">Contact</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default VolunteerRequests;