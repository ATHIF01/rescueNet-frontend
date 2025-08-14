import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
//import '../../assets/styles/admin/blooddonors.css';

function BloodDonor  ()  {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [bloodTypeFilter, setBloodTypeFilter] = useState('');
    const [dateFilter, setDateFilter] = useState('');

    // Sample blood donors data
    const [donors, setDonors] = useState([
        {
            id: 1,
            name: 'Kriti Sharma',
            bloodType: 'O+',
            date: '2025-05-01',
            age: 28,
            contact: '9876543210',
            lastDonation: '2025-05-01',
            location: 'Mumbai'
        },
        {
            id: 2,
            name: 'Ankit Verma',
            bloodType: 'A-',
            date: '2025-04-28',
            age: 32,
            contact: '8765432109',
            lastDonation: '2025-04-28',
            location: 'Delhi'
        },
        {
            id: 3,
            name: 'Deepa Gupta',
            bloodType: 'B+',
            date: '2025-04-25',
            age: 26,
            contact: '7654321098',
            lastDonation: '2025-04-25',
            location: 'Bangalore'
        },
        {
            id: 4,
            name: 'Rajesh Kumar',
            bloodType: 'AB+',
            date: '2025-04-22',
            age: 35,
            contact: '6543210987',
            lastDonation: '2025-04-22',
            location: 'Chennai'
        },
        {
            id: 5,
            name: 'Priya Singh',
            bloodType: 'O-',
            date: '2025-04-20',
            age: 30,
            contact: '5432109876',
            lastDonation: '2025-04-20',
            location: 'Kolkata'
        },
        {
            id: 6,
            name: 'Vikram Patel',
            bloodType: 'A+',
            date: '2025-04-18',
            age: 29,
            contact: '4321098765',
            lastDonation: '2025-04-18',
            location: 'Hyderabad'
        }
    ]);

    const [filteredDonors, setFilteredDonors] = useState(donors);
    const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

    useEffect(() => {
        // Apply filters and search
        let results = donors;

        if (searchTerm) {
            results = results.filter(donor =>
                donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                donor.location.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (bloodTypeFilter) {
            results = results.filter(donor => donor.bloodType === bloodTypeFilter);
        }

        if (dateFilter) {
            results = results.filter(donor => donor.date === dateFilter);
        }

        setFilteredDonors(results);
    }, [searchTerm, bloodTypeFilter, dateFilter, donors]);

    const handleGoBack = () => {
        navigate('/admin/donations');
    };

    const clearFilters = () => {
        setSearchTerm('');
        setBloodTypeFilter('');
        setDateFilter('');
    };

    return (
        <Container fluid className="p-4">
            <Row className="mb-4">
                <Col>
                    <Button variant="outline-secondary" onClick={handleGoBack} className="me-2">
                        Back
                    </Button>
                    <h2 className="d-inline-block ms-3">Blood Donors</h2>
                </Col>
            </Row>

            
            <Card>
                <Card.Body>
                    <Row className="mb-3">
                        <Col md={4}>
                            <Form.Group>
                                <Form.Control
                                    type="text"
                                    placeholder="Search by name or location"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </Form.Group>
                        </Col>
                        <Col md={3}>
                            <Form.Group>
                                <Form.Select
                                    value={bloodTypeFilter}
                                    onChange={(e) => setBloodTypeFilter(e.target.value)}
                                >
                                    <option value="">All Blood Types</option>
                                    {bloodTypes.map((type, index) => (
                                        <option key={index} value={type}>{type}</option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </Col>
                        <Col md={3}>
                            <Form.Group>
                                <Form.Control
                                    type="date"
                                    value={dateFilter}
                                    onChange={(e) => setDateFilter(e.target.value)}
                                />
                            </Form.Group>
                        </Col>
                        <Col md={2}>
                            <Button variant="secondary" onClick={clearFilters} className="w-100">
                                Clear Filters
                            </Button>
                        </Col>
                    </Row>

                    <Table striped bordered hover responsive>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Donor Name</th>
                                <th>Blood Type</th>
                                <th>Age</th>
                                <th>Contact</th>
                                <th>Last Donation</th>
                                <th>Location</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredDonors.length > 0 ? (
                                filteredDonors.map((donor) => (
                                    <tr key={donor.id}>
                                        <td>{donor.id}</td>
                                        <td>{donor.name}</td>
                                        <td><span className="badge bg-danger">{donor.bloodType}</span></td>
                                        <td>{donor.age}</td>
                                        <td>{donor.contact}</td>
                                        <td>{new Date(donor.lastDonation).toLocaleDateString()}</td>
                                        <td>{donor.location}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="text-center">No donors found</td>
                                </tr>
                            )}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default BloodDonor;