import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaFacebook, FaTwitter, FaInstagram, FaHandHoldingHeart } from 'react-icons/fa';
import "../assets/styles/footer.css"

function Footer  () {
  return (
    <footer style={{ backgroundColor: '#FFD700' }} className="text-black pt-2 pb-3 mt-5 shadow-sm">
      <Container>
        <Row className="align-items-start">
          {/* Logo and Description */}
          <Col md={4} className="mb-4">
            <h4 className="fw-bold d-flex align-items-center">
              <FaHandHoldingHeart className="me-2" />
              RescueNet
            </h4>
            <p>Your trusted partner in disaster response and recovery. Stay Safe, Stay Connected.</p>
          </Col>

          {/* Quick Links */}
          <Col md={4} className="mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-black text-decoration-none">Home</a></li>
              <li><a href="#about" className="text-black text-decoration-none">About Us</a></li>
              <li><a href="#services" className="text-black text-decoration-none">Services</a></li>
              <li><a href="#gallery" className="text-black text-decoration-none">Gallery</a></li>
              <li><a href="#contact" className="text-black text-decoration-none">Contact</a></li>
            </ul>
          </Col>

          {/* Contact Info and Social Media */}
          <Col md={4} className="mb-4">
            <h5 className="fw-bold mb-3">Contact Us</h5>
            <p>📞 +91 9876543210</p>
            <p>✉️ support@rescuenet.com</p>
            <p>🏢 123 Disaster Ave, Safe City, India</p>
            <div className="d-flex gap-3 mt-3">
              <a href="#" className="text-black fs-4"><FaFacebook /></a>
              <a href="#" className="text-black fs-4"><FaTwitter /></a>
              <a href="#" className="text-black fs-4"><FaInstagram /></a>
            </div>
          </Col>
        </Row>

        {/* Bottom Line */}
        <Row className="text-center mt-4">
          <Col>
            <p className="mb-0">© 2025 RescueNet. All Rights Reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
