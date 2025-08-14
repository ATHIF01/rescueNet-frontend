import React from 'react';
import { Row, Col, Form, Button, Card } from 'react-bootstrap';
import '../../assets/styles/admin/currentactivities.css'
import activity from '../../assets/images/carousel/activity.webp'
function CurrentActivities  ()  {
  return (
    <div>
      <h2 className="mb-4">Post Current Activities</h2>
      <Row>
        <Col md={7}>
          <Card className="mb-4">
            <Card.Body>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Activity Title</Form.Label>
                  <Form.Control type="text" placeholder="Ex: Chennai Flood Rescue" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Upload Image</Form.Label>
                  <Form.Control type="file" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Description</Form.Label>
                  <Form.Control as="textarea" rows={3} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Location</Form.Label>
                  <Form.Control type="text" placeholder="Enter location" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Date</Form.Label>
                  <Form.Control type="date" />
                </Form.Group>
                <Button variant="success">Post Activity</Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col md={5}>
          <img className='w-100' src={activity} alt="" style={{height:"100%"}} />
        </Col>
      </Row>

      <h4 className="mb-3">Recent Activities</h4>
      <Row>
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

export default CurrentActivities;