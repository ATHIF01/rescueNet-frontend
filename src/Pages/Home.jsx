import React from 'react';
import { Container, Row,Card, Col, Button } from 'react-bootstrap';


import CarouselDisasters from '../components/CarouselDisasters';
import "../assets/styles/home.css";


function Home () {
  return (
    <>
    
     
      
      
      {/* Live Disaster Updates */}
      <CarouselDisasters />
      
      {/* Services Section */}
      <Container id="services" className="my-5">
  <h3 className="text-center mb-4 fw-bold">Our Services</h3>
  <Row>
    <Col md={3}>
      <Card>
        <Card.Body>
          <Card.Title>Disaster Alerts</Card.Title>
          <Card.Text>
            Receive timely alerts for ongoing disasters in your area, including updates on safety and evacuation routes.
          </Card.Text>
          <Button variant="warning">Learn More</Button>
        </Card.Body>
      </Card>
    </Col>
    <Col md={3}>
      <Card>
        <Card.Body>
          <Card.Title>Blood Donations</Card.Title>
          <Card.Text>
            Donate blood to help save lives during disasters. Our platform makes it easy to find donation centers.
          </Card.Text>
          <Button variant="warning">Learn More</Button>
        </Card.Body>
      </Card>
    </Col>
    <Col md={3}>
      <Card>
        <Card.Body>
          <Card.Title>Volunteer Opportunities</Card.Title>
          <Card.Text>
            Join rescue missions and volunteer for relief operations during ongoing disasters.
          </Card.Text>
          <Button variant="warning">Learn More</Button>
        </Card.Body>
      </Card>
    </Col>
    <Col md={3}>
      <Card>
        <Card.Body>
          <Card.Title>Resource Distribution</Card.Title>
          <Card.Text>
            Help distribute essential resources to affected areas during a disaster.
          </Card.Text>
          <Button variant="warning">Learn More</Button>
        </Card.Body>
      </Card>
    </Col>
  </Row>

  <Row className="mt-4">
    <Col md={3}>
      <Card>
        <Card.Body>
          <Card.Title>First Aid Training</Card.Title>
          <Card.Text>
            Get trained in basic first aid to help during emergencies and disasters.
          </Card.Text>
          <Button variant="warning">Learn More</Button>
        </Card.Body>
      </Card>
    </Col>
    <Col md={3}>
      <Card>
        <Card.Body>
          <Card.Title>Emergency Shelter</Card.Title>
          <Card.Text>
            Find temporary shelters for those displaced by disasters in your area.
          </Card.Text>
          <Button variant="warning">Learn More</Button>
        </Card.Body>
      </Card>
    </Col>
    <Col md={3}>
      <Card>
        <Card.Body>
          <Card.Title>Disaster Relief Fund</Card.Title>
          <Card.Text>
            Donate or raise funds to support relief efforts in disaster-stricken regions.
          </Card.Text>
          <Button variant="warning">Learn More</Button>
        </Card.Body>
      </Card>
    </Col>
    <Col md={3}>
      <Card>
        <Card.Body>
          <Card.Title>Evacuation Plans</Card.Title>
          <Card.Text>
            Learn about evacuation plans and emergency procedures in case of a disaster.
          </Card.Text>
          <Button variant="warning">Learn More</Button>
        </Card.Body>
      </Card>
    </Col>
  </Row>
</Container>



      {/* Reviews Section */}
      <Container id="reviews" className="my-5">
        <h3 className="text-center mb-4 fw-bold">Customer Reviews</h3>
        <Row>
          <Col md={4}>
            <Card>
              <Card.Body>
                <Card.Title>Disaster Alerts</Card.Title>
                <Card.Text>
                  "The disaster alerts have been a lifesaver! I get timely updates on what’s happening in my area, which helps me stay safe."
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card>
              <Card.Body>
                <Card.Title>Blood Donations</Card.Title>
                <Card.Text>
                  "It was so easy to find a blood donation center near me. I was able to contribute and help those in need during the crisis."
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card>
              <Card.Body>
                <Card.Title>Volunteer Opportunities</Card.Title>
                <Card.Text>
                  "I joined a volunteer team for rescue missions, and it was an incredibly rewarding experience. I’m proud to help those in need."
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      
   
    </>
  );
};

export default Home;
