import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { FaHandHoldingHeart } from 'react-icons/fa'; // Example font-awesome icon
import "../assets/styles/header.css"
function Header ()  {
  return (
    <Navbar expand="lg" style={{ backgroundColor: '#FFD63A' }} variant="light" sticky="top" className="shadow-sm py-3">
      <Container>
        {/* RescueNet Logo */}
        <Navbar.Brand href="/" className="fw-bold text-black d-flex align-items-center">
          <FaHandHoldingHeart className="me-2" />
          RescueNet
        </Navbar.Brand>

        {/* Toggle Button for Mobile */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* Navbar Links */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            <Nav.Link href="/" className="text-black fw-semibold px-3">Home</Nav.Link>
            <Nav.Link href="/aboutus" className="text-black fw-semibold px-3">About Us</Nav.Link>
            <Nav.Link href="/services" className="text-black fw-semibold px-3">Services</Nav.Link>
            <Nav.Link href="/gallery" className="text-black fw-semibold px-3">Gallery</Nav.Link>
            <Nav.Link href="/reviews" className="text-black fw-semibold px-3">Reviews</Nav.Link>
            <Nav.Link href="/contactus" className="text-black fw-semibold px-3">Contact Us</Nav.Link>
          </Nav>

          {/* Login / Register Buttons */}
          <div className="d-flex">
            <Button href="/login" variant="dark" className="me-2 px-4">Login</Button>
            <Button href="/register" variant="outline-dark" className="px-4">Register</Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
