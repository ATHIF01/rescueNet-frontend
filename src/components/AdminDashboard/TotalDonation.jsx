import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Form, InputGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
// import '../../assets/styles/admin/totaldonations.css'; // Create this CSS file for custom styling

function TotalDonation  ()  {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [dateFilter, setDateFilter] = useState('');
    const [disasterFilter, setDisasterFilter] = useState('');

    // Sample donation data - in a real app, this would come from an API
    const [donations, setDonations] = useState([
        {
            id: 1,
            name: 'Suresh Mehta',
            amount: 5000,
            date: '2025-05-02',
            disaster: 'Bihar Floods',
            paymentMethod: 'Credit Card',
            status: 'Completed'
        },
        {
            id: 2,
            name: 'Kavita Sharma',
            amount: 10000,
            date: '2025-05-01',
            disaster: 'Kerala Relief',
            paymentMethod: 'UPI',
            status: 'Completed'
        },
        {
            id: 3,
            name: 'Rahul Gupta',
            amount: 7500,
            date: '2025-04-30',
            disaster: 'Uttarakhand',
            paymentMethod: 'Net Banking',
            status: 'Completed'
        },
        {
            id: 4,
            name: 'Priya Patel',
            amount: 3000,
            date: '2025-04-28',
            disaster: 'Tamil Nadu Cyclone',
            paymentMethod: 'UPI',
            status: 'Completed'
        },
        {
            id: 5,
            name: 'Vikram Singh',
            amount: 15000,
            date: '2025-04-25',
            disaster: 'Bihar Floods',
            paymentMethod: 'Credit Card',
            status: 'Completed'
        },
        {
            id: 6,
            name: 'Neha Desai',
            amount: 2000,
            date: '2025-04-22',
            disaster: 'General',
            paymentMethod: 'Debit Card',
            status: 'Completed'
        },
        {
            id: 7,
            name: 'Amit Verma',
            amount: 5000,
            date: '2025-04-20',
            disaster: 'Kerala Relief',
            paymentMethod: 'UPI',
            status: 'Completed'
        }
    ]);

    const [filteredDonations, setFilteredDonations] = useState(donations);
    const [totalAmount, setTotalAmount] = useState(0);

    useEffect(() => {
        // Apply filters and search
        let results = donations;

        if (searchTerm) {
            results = results.filter(donation =>
                donation.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (dateFilter) {
            results = results.filter(donation =>
                donation.date === dateFilter
            );
        }

        if (disasterFilter) {
            results = results.filter(donation =>
                donation.disaster === disasterFilter
            );
        }

        setFilteredDonations(results);

        // Calculate total amount
        const total = results.reduce((sum, donation) => sum + donation.amount, 0);
        setTotalAmount(total);
    }, [searchTerm, dateFilter, disasterFilter, donations]);

    // Get unique disasters for the filter dropdown
    const uniqueDisasters = [...new Set(donations.map(item => item.disaster))];

    const handleGoBack = () => {
        navigate('/admin/donations');
    };

    const clearFilters = () => {
        setSearchTerm('');
        setDateFilter('');
        setDisasterFilter('');
    };

    const formatCurrency = (amount) => {
        return '₹' + amount.toLocaleString('en-IN');
    };

    return (
        <Container fluid className="p-4">
            <Row className="mb-4">
                <Col>
                    <Button variant="outline-secondary" onClick={handleGoBack} className="me-2">
                        Back
                    </Button>
                    <h2 className="d-inline-block ms-3">Total Financial Donations</h2>
                </Col>
            </Row>


            <Card>
                <Card.Body>
                    <Row className="mb-3">
                        <Col md={4}>
                            <Form.Group>
                                <Form.Control
                                    type="text"
                                    placeholder="Search by donor name"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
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
                        <Col md={3}>
                            <Form.Select
                                value={disasterFilter}
                                onChange={(e) => setDisasterFilter(e.target.value)}
                            >
                                <option value="">All Disasters</option>
                                {uniqueDisasters.map((disaster, index) => (
                                    <option key={index} value={disaster}>{disaster}</option>
                                ))}
                            </Form.Select>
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
                                <th>Amount</th>
                                <th>Date</th>
                                <th>Disaster</th>
                                <th>Payment Method</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredDonations.length > 0 ? (
                                filteredDonations.map((donation) => (
                                    <tr key={donation.id}>
                                        <td>{donation.id}</td>
                                        <td>{donation.name}</td>
                                        <td>{formatCurrency(donation.amount)}</td>
                                        <td>{new Date(donation.date).toLocaleDateString()}</td>
                                        <td>{donation.disaster}</td>
                                        <td>{donation.paymentMethod}</td>
                                        <td>
                                            <span className="badge bg-success">{donation.status}</span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="text-center">No donations found</td>
                                </tr>
                            )}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default TotalDonation;