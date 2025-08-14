import React from 'react';
import '../../assets/styles/resource.css';
import { Row, Col, Card, Button } from 'react-bootstrap';

function Resources() {
  return (
    <>
      <h4 className="mb-3">Recent Activities</h4>
      <Row>
        <Col md={6}>
          <Card className="mb-3">
            <Card.Img variant="top" src="/api/placeholder/400/200" alt="Activity Image" />
            <Card.Body>
              <Card.Title>Kerala Flood Rescue Operation</Card.Title>
              <Card.Text>
                Successfully rescued 50 people from flooded areas in Wayanad district.
              </Card.Text>
              <Card.Text>
                <small className="text-muted">Posted on May 1, 2025</small>
              </Card.Text>
              <Button variant="danger" size="sm">Delete</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="mb-3">
            <Card.Img variant="top" src="/api/placeholder/400/200" alt="Activity Image" />
            <Card.Body>
              <Card.Title>Medical Camp in Odisha</Card.Title>
              <Card.Text>
                Free medical camp conducted for cyclone victims in coastal Odisha.
              </Card.Text>
              <Card.Text>
                <small className="text-muted">Posted on April 28, 2025</small>
              </Card.Text>
              <Button variant="danger" size="sm">Delete</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
}

export default Resources;
