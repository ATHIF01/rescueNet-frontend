// File: src/components/Admin/PostAlerts.jsx
import React from 'react';
import { Row, Col, Form, Button, Card } from 'react-bootstrap';
import'../../assets/styles/admin/postalert.css'
import post from '../../assets/images/carousel/post2.png'

function PostAlerts ()  {
  return (
    <div className='p-5'>
      <h2 className="mb-4">Post New Disaster Alert</h2>
      <Row className='mt-5'>
        <Col md={7}>
          <Card>
            <Card.Body>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Alert Title</Form.Label>
                  <Form.Control type="text" placeholder="Enter alert title" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Alert Details</Form.Label>
                  <Form.Control as="textarea" rows={3} placeholder="Enter full alert message" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Alert Type</Form.Label>
                  <Form.Select>
                    <option>Emergency</option>
                    <option>Warning</option>
                    <option>Information</option>
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Location</Form.Label>
                  <Form.Control type="text" placeholder="Enter location" />
                </Form.Group>
                <Button variant="warning">Post Alert 🔔</Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
        <Col md={5}>
        <img className='w-100' src={post} alt="" />
        </Col>
        
      </Row>
      <Row className='mt-5'>
              <Col md={6}>
                <Card className="mb-3">
                  <Card.Img variant="top" src="/api/placeholder/400/200" alt="Activity Image" />
                  <Card.Body>
                    <Card.Title>Kerala Flood Rescue Operation</Card.Title>
                    <Card.Text>Successfully rescued 50 people from flooded areas in Wayanad district.</Card.Text>
                    <Card.Text><small className="text-muted">Posted on May 1, 2025</small></Card.Text>
                    <Button variant="danger" size="sm">Delete</Button>
                  </Card.Body>
                </Card>
              </Col>
      
              <Col md={6}>
                <Card className="mb-3">
                  <Card.Img variant="top" src="/api/placeholder/400/200" alt="Activity Image" />
                  <Card.Body>
                    <Card.Title>Medical Camp in Odisha</Card.Title>
                    <Card.Text>Free medical camp conducted for cyclone victims in coastal Odisha.</Card.Text>
                    <Card.Text><small className="text-muted">Posted on April 28, 2025</small></Card.Text>
                    <Button variant="danger" size="sm">Delete</Button>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
      
      
    </div>
  );
};

export default PostAlerts;