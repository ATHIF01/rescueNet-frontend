import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { FaBell, FaFirstAid, FaHandsHelping, FaHome, FaBoxOpen, FaDonate, FaRoute, FaMapMarkedAlt } from 'react-icons/fa';
import '../assets/styles/services.css';

function Services () {
  const services = [
    {
      title: "Disaster Alerts & Early Warning",
      description: "Our comprehensive early warning system provides real-time alerts for natural disasters including earthquakes, floods, hurricanes, and wildfires. Subscribe to location-based notifications to receive evacuation instructions and safety protocols.",
      icon: <FaBell className="service-icon" />,
      features: ["Push notifications", "SMS alerts", "Email updates", "Weather warnings"],
      urgencyLevel: "Critical"
    },
    {
      title: "Blood Donation Networks",
      description: "Our blood donation network connects donors with hospitals and emergency services during crisis situations. Find nearby donation centers, schedule appointments, and track your donation history through our integrated platform.",
      icon: <FaDonate className="service-icon" />,
      features: ["Donor matching", "Appointment scheduling", "Blood type tracking", "Urgent requests"],
      urgencyLevel: "High"
    },
    {
      title: "Volunteer Coordination",
      description: "Join our network of disaster response volunteers and contribute your skills where they're needed most. We provide training, coordination, and deployment services to ensure efficient disaster response across affected regions.",
      icon: <FaHandsHelping className="service-icon" />,
      features: ["Skill matching", "Training programs", "Team coordination", "Certificate programs"],
      urgencyLevel: "Medium"
    },
    {
      title: "Resource Distribution Management",
      description: "Our logistics platform coordinates the distribution of essential supplies during emergencies. We optimize delivery routes, track inventory, and ensure equitable distribution of food, water, medicine, and shelter materials.",
      icon: <FaBoxOpen className="service-icon" />,
      features: ["Supply chain tracking", "Need assessment", "Distribution planning", "Inventory management"],
      urgencyLevel: "High"
    },
    {
      title: "First Aid & Medical Training",
      description: "Comprehensive disaster medical training from basic first aid to advanced emergency response techniques. Our certified instructors provide hands-on training for individuals, communities, and organizations to build resilience.",
      icon: <FaFirstAid className="service-icon" />,
      features: ["CPR certification", "Trauma care", "Triage training", "Mental health first aid"],
      urgencyLevel: "Medium"
    },
    {
      title: "Emergency Shelter Network",
      description: "Our shelter network identifies, establishes, and manages safe locations for displaced populations. We coordinate with local authorities to provide temporary housing with essential amenities during disaster situations.",
      icon: <FaHome className="service-icon" />,
      features: ["Facility mapping", "Capacity management", "Family reunification", "Pet-friendly options"],
      urgencyLevel: "Critical"
    },
    {
      title: "Disaster Relief Fundraising",
      description: "Our transparent fundraising platform ensures that donations reach those most affected by disasters. We provide accountability reports and allow donors to specify which relief efforts they wish to support.",
      icon: <FaDonate className="service-icon" />,
      features: ["Direct donations", "Corporate matching", "Fundraising events", "Impact reporting"],
      urgencyLevel: "Medium"
    },
    {
      title: "Evacuation Route Planning",
      description: "Interactive evacuation maps and personalized route planning to help communities navigate to safety during emergencies. Our system accounts for traffic conditions, road closures, and safe zones.",
      icon: <FaRoute className="service-icon" />,
      features: ["Interactive maps", "Real-time updates", "Offline functionality", "Accessibility options"],
      urgencyLevel: "Critical"
    }
  ];

  const getUrgencyBadgeVariant = (level) => {
    switch (level) {
      case "Critical": return "danger";
      case "High": return "warning";
      case "Medium": return "info";
      default: return "secondary";
    }
  };

  return (
    <div className="services-page">
      <div className="service-hero">
        <Container>
          <h1 className="text-center">Disaster Management Services</h1>
          <p className="text-center lead">Comprehensive solutions for disaster preparedness, response, and recovery</p>
        </Container>
      </div>

      <Container className="services-main">
        <div className="services-intro text-center mb-5">
          <h2>How We Can Help</h2>
          <p className="lead">Our integrated services are designed to support communities before, during, and after disaster situations</p>
        </div>

        <Row>
          {services.map((service, index) => (
            <Col lg={6} className="mb-4" key={index}>
              <Card className="service-card h-100">
                <Card.Header className="d-flex justify-content-between align-items-center">
                  {service.icon}
                  <Badge bg={getUrgencyBadgeVariant(service.urgencyLevel)} className="urgency-badge">
                    {service.urgencyLevel}
                  </Badge>
                </Card.Header>
                <Card.Body>
                  <Card.Title>{service.title}</Card.Title>
                  <Card.Text>{service.description}</Card.Text>
                  <div className="features-container">
                    {service.features.map((feature, i) => (
                      <span className="feature-tag" key={i}>{feature}</span>
                    ))}
                  </div>
                </Card.Body>
                <Card.Footer>
                  <Button style={{backgroundColor:"orange",color:"black"}}  className="service-button ">Access Service</Button>
                  
                </Card.Footer>
              </Card>
            </Col>
          ))}
        </Row>

        <div className="cta-section text-center mt-5 p-5">
          <h3>More Disaster Update</h3>
<p>Stay informed with real-time updates and learn how to respond effectively during natural disasters. Don't miss our upcoming workshop designed to equip you with life-saving skills.</p>          <Button variant="danger" size="lg">CLICk HERE</Button>
        </div>
      </Container>
    </div>
  );
};

export default Services;