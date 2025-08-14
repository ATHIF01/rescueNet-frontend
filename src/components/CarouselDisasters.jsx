import React, { useState } from 'react';
import { Carousel, Badge, Container, Row, Col } from 'react-bootstrap';
import { FaFireAlt, FaCheckCircle } from 'react-icons/fa'; // Font Awesome Icons
import "../assets/styles/corousel.css";



function CarouselDisasters  ()  {
  const disasters = [
  {
    id: 1,
    title: "Earthquake in City X",
    description: "A massive earthquake hit City X. Rescue operations are ongoing.",
    status: "Active",
    image: "./src/assets/images/carousel/1.jpeg"
  },
  {
    id: 2,
    title: "Flood in City Y",
    description: "Heavy rains caused flooding in City Y. Evacuations are in progress.",
    status: "Safe",
    image: "./src/assets/images/carousel/6.jpeg"
  },
  {
    id: 3,
    title: "Wildfire in Region Z",
    description: "A wildfire is currently spreading across Region Z. Volunteer support is needed.",
    status: "Active",
    image: "./src/assets/images/carousel/3.jpeg"
  },
];
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex, e) => {
    setIndex(selectedIndex);
  };

  return (
    <Container className="my-5">
      <h3 className="text-center mb-4 fw-bold">Live Disaster Updates</h3>
      <Carousel activeIndex={index} onSelect={handleSelect} interval={3000} className="shadow-lg rounded">
        {disasters.map((disaster) => (
          <Carousel.Item key={disaster.id}>
            <Row className="justify-content-center">
              <Col md={12} className="text-center">
                {/* Disaster Image */}
                <img src={disaster.image} alt={disaster.title} className="d-block w-100 carousel-image rounded" />
                <h4 className="my-3">{disaster.title}</h4>
                <p>{disaster.description}</p>
                {/* Status Badge */}
                <Badge
                  pill
                  bg={disaster.status === "Active" ? "danger" : "success"}
                  className="mb-3"
                >
                  {disaster.status === "Active" ? <FaFireAlt /> : <FaCheckCircle />}
                  {disaster.status === "Active" ? " Active" : " Safe"}
                </Badge>
              </Col>
            </Row>
          </Carousel.Item>
        ))}
      </Carousel>
    </Container>
  );
};

export default CarouselDisasters;
