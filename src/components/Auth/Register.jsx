import React, { useEffect, useState } from 'react';
import { Button, Form, Row, Col } from 'react-bootstrap';
import "../../assets/styles/register.css";
import { ToastContainer, toast } from 'react-toastify';
import Header from '../Header';
import Footer from '../Footer';
import { registerApi } from '../../BackendConnection/allApi';
import { useNavigate } from 'react-router-dom';

function Register() {

  const navigate = useNavigate()

  const [userData, setUserData] = useState({
    name: "",
    email: "",
    mobile: "",
    location: "",
    password: ""
  })

const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append('disasterType', disasterType);
  formData.append('location', location);
  formData.append('description', description);
  formData.append('severity', severity);
  if (image) {
    formData.append('image', image);
  }

  try {
    const response = await axios.post(
      'http://localhost:5002/user/report-disaster',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    if (response.status === 201) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setDisasterType('');
        setLocation('');
        setDescription('');
        setSeverity('Low');
        setImage(null);
      }, 3000);
    } else {
      console.error("Unexpected response:", response);
    }
  } catch (error) {
    console.error("Error submitting disaster report:", error);
  }
};
useEffect(()=>{
  setUserData({
    name:"",
    email:"",
    mobile:"",
    location:"",
    password:"",

  })
},[])

  return (
    <>

      <div className="register-fullscreen">
        <Row className="g-0 h-100 w-100">

          {/* Left Side - Image */}
          <Col md={6} className="d-flex align-items-center justify-content-center register-image">
            <img
              src="./src/assets/images/carousel/register.png"
              alt="Registration"
              className="register-img"
            />
          </Col>

          {/* Right Side - Form */}
          <Col md={6} className="d-flex align-items-center justify-content-center">
            <div className="register-box p-4">
              <h3 className="text-center mb-4">User Registration</h3>
              <Form>
                <Form.Group controlId="formBasicName" className="mb-2">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your full name" className="register-input"
                    value={userData.name}
                    onChange={(e) => setUserData({ ...userData, name: e.target.value })} />
                </Form.Group>

                <Form.Group controlId="formBasicEmail" className="mb-2">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="Enter email" className="register-input"
                    value={userData.email}
                    onChange={(e) => setUserData({ ...userData, email: e.target.value })} />
                </Form.Group>

                <Form.Group controlId="formBasicName" className="mb-2">
                  <Form.Label>Mobile number</Form.Label>
                  <Form.Control type="text" placeholder="Enter your mobile number" className="register-input"
                    value={userData.mobile}
                    onChange={(e) => setUserData({ ...userData, mobile: e.target.value })} />
                </Form.Group>

                <Form.Group controlId="formBasicName" className="mb-2">
                  <Form.Label>Location</Form.Label>
                  <Form.Control type="text" placeholder="Enter your location" className="register-input"
                    value={userData.location}
                    onChange={(e) => setUserData({ ...userData, location: e.target.value })} />
                </Form.Group>

                <Form.Group controlId="formBasicPassword" className="mb-2">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" placeholder="Password" className="register-input"
                    value={userData.password}
                    onChange={(e) => setUserData({ ...userData, password: e.target.value })} />
                </Form.Group>

                <Button variant="dark"  className="w-100 register-button" onClick={handleRegester}>
                  Register
                </Button>
              </Form>
            </div>
          </Col>

        </Row>
      </div>
      <ToastContainer />
    </>
  );
};

export default Register;
