import React from 'react';
import { Row, Col, Card, Button } from 'react-bootstrap';
 import '../../assets/styles/admin/disasterreport.css'
function DisasterReports () {
  return (
    <div>
      <h2 className="mb-4">User Disaster Reports</h2>
      <Row>
        <Col md={6}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Flood in Bihar</Card.Title>
              <Card.Text>Heavy rain caused overflow in Ganga river, several houses affected.</Card.Text>
              <Button variant="success" className="me-2">Approve</Button>
              <Button variant="danger">Reject</Button>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Forest Fire in Uttarakhand</Card.Title>
              <Card.Text>Fire spread across 5 hectares of forest land, wildlife threatened.</Card.Text>
              <Button variant="success" className="me-2">Approve</Button>
              <Button variant="danger">Reject</Button>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6}>
          <Card className="mb-3">
            <Card.Body>
              <Card.Title>Earthquake in Assam</Card.Title>
              <Card.Text>Magnitude 4.2 earthquake reported in eastern Assam, minor damages.</Card.Text>
              <Button variant="success" className="me-2">Approve</Button>
              <Button variant="danger">Reject</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DisasterReports;