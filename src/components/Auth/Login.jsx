import React, { useEffect, useState } from 'react';
import { Button, Form, Row, Col, } from 'react-bootstrap';
import "../../assets/styles/login.css"; // Import your custom styles
import Header from '../Header';
import Footer from '../Footer';
import { ToastContainer, toast } from 'react-toastify';
import { loginApi } from '../../BackendConnection/allApi';
import { useNavigate } from 'react-router-dom';

function Login ()  {

  const navigate = useNavigate()

  const [userData, setUserData] = useState({
    email: "",
    password: ""
  })
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage('')
    const { email, password } = userData;

    if (!email || !password) {
      toast.warning("Please fill the form completely");
      return;
    }

    try {
      const result = await loginApi(userData); // Make sure loginApi is correct

      if (result.status === 200 && result.data) {
        const { user_data, jwt_token } = result.data;
        if (!user_data || !jwt_token) {
          toast.error('Invalid response from server');
          console.error('Missing user_data or jwt_token:', result.data);
          return;
        }

        sessionStorage.setItem("existingUser", JSON.stringify(user_data));
        sessionStorage.setItem("token", jwt_token);

        toast.success(`${email} login successful`);

        if (user_data.role === 'User') {
          navigate('/userdashboard', { replace: true });
        } else if (user_data.role === 'Admin') {
          navigate('/admindashboard', { replace: true });
        } else {
          toast.error("Invalid role");
          navigate('/login', { replace: true })
        }

      } else {
        const errorMsg = result.data?.message || 'Login failed. Please try again.';
        setErrorMessage(errorMsg);
        toast.error(errorMsg);
        console.error('Login failed:', result.status, result.data);
      }
    }
    catch (error) {
      const errorMsg = error.data?.message || 'Network error. Please check server status.';
      setErrorMessage(errorMsg);
      toast.error(errorMsg);
      console.error('Login error:', error);
    }
  };
  useEffect(() => {
    setUserData({ email: '', password: '' });
    sessionStorage.removeItem('existingUser');
    sessionStorage.removeItem('token');
  }, []);



  ;

  return (
    <>

      <div className="login-fullscreen">
        <Row className="g-0 h-100 w-100">

          {/* Left Side - Image */}
          <Col md={6} className="d-flex align-items-center justify-content-center register-image">
            <img
              src="./src/assets/images/carousel/login.avif"
              alt="Registration"
              className="register-img"
            />
          </Col>

          {/* Right Side - Form */}
          <Col md={6} className="d-flex align-items-center justify-content-center">
            <div className="login-box p-5">
              <h3 className="text-center mb-4">User Login</h3>
              <Form>
                <Form.Group controlId="formBasicEmail" className="mb-3">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control type="email" placeholder="Enter email" className="login-input"
                    value={userData.email}
                    onChange={(e) => setUserData({ ...userData, email: e.target.value })} />
                </Form.Group>

                <Form.Group controlId="formBasicPassword" className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" placeholder="Password" className="login-input"
                    value={userData.password}
                    onChange={(e) => setUserData({ ...userData, password: e.target.value })}
                  />
                </Form.Group>

                <Button variant="dark" className="w-100 login-button" onClick={handleLogin}>
                  Login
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

export default Login;
