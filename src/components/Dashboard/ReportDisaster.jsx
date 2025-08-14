import React, { useState } from 'react';
import { Row, Col, Form, Button } from 'react-bootstrap';
import '../../assets/styles/reportdisaster.css';
import Image from '../../assets/images/carousel/report6.png';
import { reportDisasterApi } from '../../BackendConnection/allApi';

function ReportDisaster() {
  const [reportDisasterdetails, setReportDisasterdetails] = useState({
    disasterType: "",
    location: "",
    description: "",
    severity: "",
    image: null,
  });

  const handleImageChange = (e) => {
    setReportDisasterdetails({ ...reportDisasterdetails, image: e.target.files[0] });
  };

  const addReport = async () => {
    const { disasterType, location, description, severity, image } = reportDisasterdetails;

    if (!disasterType || !location || !description || !severity || !image) {
      alert("Please fill the form completely");
      return;
    }

    const formData = new FormData();
    formData.append("disasterType", disasterType);
    formData.append("location", location);
    formData.append("description", description);
    formData.append("severity", severity);
    formData.append("image", image);

    try {
      const result = await reportDisasterApi(formData);
      console.log("report:", result);
      if (result.status === 201) {
        alert(result.data);
        // Reset form
        setReportDisasterdetails({
          disasterType: "",
          location: "",
          description: "",
          severity: "",
          image: null,
        });
      } else if (result.status === 406) {
        alert("Report already exists");
      }
    } catch (err) {
      console.error("Error submitting report:", err);
      alert("Failed to submit report");
    }
  };

  return (
    <div className="disaster-fullscreen">
      <Row className="p-5 h-100 w-100">
        <Col md={5} className="d-flex align-items-center justify-content-center disaster-image">
          <img src={Image} alt="Disaster Response" className="disaster-img" />
        </Col>

        <Col md={7}style={{height:"100vh"}} className="d-flex align-items-center justify-content-center ">
          <div className="disaster-report-box p-5">
            <h2 className="text-center mb-4 report-title">Report a Disaster</h2>

            <Form style={{height:"700px"}}>
              <Form.Group className="mb-4" controlId="disasterType">
                <Form.Label className="form-label-enhanced">Disaster Type</Form.Label>
                <Form.Select
                  value={reportDisasterdetails.disasterType}
                  onChange={(e) => setReportDisasterdetails({ ...reportDisasterdetails, disasterType: e.target.value })}
                  className="disaster-input form-control-lg"
                >
                  <option value="">Select disaster type</option>
                  <option value="Flood">Flood</option>
                  <option value="Earthquake">Earthquake</option>
                  <option value="Fire">Fire</option>
                  <option value="Cyclone">Cyclone</option>
                  <option value="Landslide">Landslide</option>
                  <option value="Other">Other</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-4" controlId="location">
                <Form.Label className="form-label-enhanced">Location</Form.Label>
                <Form.Control
                  type="text"
                  value={reportDisasterdetails.location}
                  onChange={(e) => setReportDisasterdetails({ ...reportDisasterdetails, location: e.target.value })}
                  placeholder="Enter location"
                  className="disaster-input form-control-lg"
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="description">
                <Form.Label className="form-label-enhanced">Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={reportDisasterdetails.description}
                  onChange={(e) => setReportDisasterdetails({ ...reportDisasterdetails, description: e.target.value })}
                  placeholder="Describe the disaster"
                  className="disaster-input form-control-lg"
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="severity">
                <Form.Label className="form-label-enhanced">Severity</Form.Label>
                <Form.Select
                  value={reportDisasterdetails.severity}
                  onChange={(e) => setReportDisasterdetails({ ...reportDisasterdetails, severity: e.target.value })}
                  className="disaster-input form-control-lg"
                >
                  <option value="">Select severity</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </Form.Select>
              </Form.Group>


              <Form.Group className="mb-4" controlId="image">
                <Form.Label className="form-label-enhanced">Upload Image</Form.Label>
                <Form.Control
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="disaster-input form-control-lg"
                />
              </Form.Group>
              <Button className="w-100 disaster-button btn-lg mt-1 mb-1" onClick={addReport}>
                Submit Disaster Report
              </Button>

            </Form>
          </div>
        </Col>
      </Row>
    </div>
  );
}

export default ReportDisaster;
