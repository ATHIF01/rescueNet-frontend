import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import '../../assets/styles/userVolunteerRequest.css';
import volnter from '../../assets/images/carousel/vol.png'

function UserVolunteerRequest ()  {
  const [formData, setFormData] = useState({
    fullName: '',
    disasterType: '',
    skillType: '',
    experience: '',
    description: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Here you would typically send the data to your backend
    alert('Thank you for volunteering! Your request has been submitted.');
    // Reset form
    setFormData({
      fullName: '',
      disasterType: '',
      skillType: '',
      experience: '',
      description: ''
    });
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4">Volunteer Request Form</h2>
      <img 
    src={volnter} 
    alt="Volunteer Banner" 
    className="img-fluid w-100 rounded mb-4"
    style={{height:"300px"}}
  />
      
      <Card className="shadow-sm">
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control 
                    type="text" 
                    name="fullName" 
                    value={formData.fullName} 
                    onChange={handleChange}
                    required 
                  />
                </Form.Group>
              </Col>
              
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Disaster Relief Type</Form.Label>
                  <Form.Select 
                    name="disasterType" 
                    value={formData.disasterType} 
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Relief Operation</option>
                    <option value="Kerala Flood Relief">Kerala Flood Relief</option>
                    <option value="Bihar Flood Relief">Bihar Flood Relief</option>
                    <option value="General Volunteer">General Volunteer</option>
                    <option value="Cyclone Relief">Cyclone Relief</option>
                    <option value="Earthquake Relief">Earthquake Relief</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Skill Type</Form.Label>
                  <Form.Select 
                    name="skillType" 
                    value={formData.skillType} 
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Your Skills</option>
                    <option value="Medical Support">Medical Support</option>
                    <option value="Rescue Operations">Rescue Operations</option>
                    <option value="Food Distribution">Food Distribution</option>
                    <option value="Logistics">Logistics</option>
                    <option value="Communication">Communication</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Experience (in years)</Form.Label>
                  <Form.Select 
                    name="experience" 
                    value={formData.experience} 
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Experience</option>
                    <option value="Less than 1 year">Less than 1 year</option>
                    <option value="1 Year Experience">1 Year Experience</option>
                    <option value="2 Years Experience">2 Years Experience</option>
                    <option value="3 Years Experience">3 Years Experience</option>
                    <option value="4 Years Experience">4 Years Experience</option>
                    <option value="5+ Years Experience">5+ Years Experience</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            
            <Form.Group className="mb-4">
              <Form.Label>Brief Description of How You Want to Help</Form.Label>
              <Form.Control 
                as="textarea" 
                name="description" 
                value={formData.description} 
                onChange={handleChange}
                rows={3}
                placeholder="Describe your skills and how you can contribute to the relief efforts..."
                required
              />
            </Form.Group>
            
            <div className="d-grid gap-2">
              <Button variant="primary" type="submit" size="lg">
                Submit Volunteer Request
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
      
      {/* Optional: Preview Section */}
      {formData.fullName && (
        <Card className="mt-4">
          <Card.Header as="h5">Preview Your Request</Card.Header>
          <Card.Body>
            <Card.Title>{formData.fullName}</Card.Title>
            <Card.Subtitle className="mb-2 text-muted">{formData.disasterType}</Card.Subtitle>
            <Card.Text>
              <span className="badge bg-info me-2">{formData.skillType}</span>
              <span className="badge bg-secondary">{formData.experience}</span>
            </Card.Text>
            <Card.Text>{formData.description}</Card.Text>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};

export default UserVolunteerRequest;