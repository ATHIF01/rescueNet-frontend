import React from 'react';
import { Row, Col, Card, Table } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import '../../assets/styles/admin/donationsummary.css';

function DonationSummary ()  {
  const navigate = useNavigate();

  const handleTotalDonationClick = () => {
    navigate('/admin/total-donations');
  };

  const handleBloodDonorsClick = () => {
    navigate('/admin/blood-donors');
  };

  const handleReliefMaterialClick = () => {
    navigate('/admin/relief-material');
  };

  return (
    <div>
      <h2 className="mb-4">Donation Summary</h2>
      
      <Row className="mb-4">
        <Col md={4}>
          <Card 
            bg="light" 
            className="text-center" 
            onClick={handleTotalDonationClick}
            style={{ cursor: 'pointer' }}
          >
            <Card.Body>
              <Card.Title>Total Donations</Card.Title>
              <h4>₹50,000</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card 
            bg="light" 
            className="text-center"
            onClick={handleBloodDonorsClick}
            style={{ cursor: 'pointer' }}
          >
            <Card.Body>
              <Card.Title>Blood Donors</Card.Title>
              <h4>120 Donors</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card 
            bg="light" 
            className="text-center"
            onClick={handleReliefMaterialClick}
            style={{ cursor: 'pointer' }}
          >
            <Card.Body>
              <Card.Title>Relief Material</Card.Title>
              <h4>250 kg</h4>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
      <h4 className="mb-3">Recent Donations</h4>
      <Row>
        <Col md={12}>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Type</th>
                <th>Amount/Quantity</th>
                <th>Date</th>
                <th>Disaster</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Suresh Mehta</td>
                <td>Financial</td>
                <td>₹5,000</td>
                <td>May 2, 2025</td>
                <td>Bihar Floods</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Kriti Sharma</td>
                <td>Blood</td>
                <td>O+</td>
                <td>May 1, 2025</td>
                <td>General</td>
              </tr>
              <tr>
                <td>3</td>
                <td>Gaurav Patel</td>
                <td>Supplies</td>
                <td>Blankets - 50</td>
                <td>April 30, 2025</td>
                <td>Uttarakhand</td>
              </tr>
            </tbody>
          </Table>
        </Col>
      </Row>
    </div>
  );
};

export default DonationSummary;