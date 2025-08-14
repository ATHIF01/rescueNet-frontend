import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
// import '../../assets/styles/admin/reliefmaterial.css';

function ReliefMaterial  ()  {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');
    const [disasterFilter, setDisasterFilter] = useState('');

    // Sample relief material data
    const [materials, setMaterials] = useState([
        {
            id: 1,
            itemName: 'Blankets',
            quantity: 50,
            category: 'Bedding',
            receivedDate: '2025-04-30',
            disaster: 'Uttarakhand',
            donor: 'Gaurav Patel',
            storageLocation: 'Warehouse A'
        },
        {
            id: 2,
            itemName: 'Drinking Water',
            quantity: 200,
            unit: 'bottles',
            category: 'Food & Water',
            receivedDate: '2025-04-28',
            disaster: 'Bihar Floods',
            donor: 'Reliance Foundation',
            storageLocation: 'Warehouse B'
        },
        {
            id: 3,
            itemName: 'Rice',
            quantity: 500,
            unit: 'kg',
            category: 'Food & Water',
            receivedDate: '2025-04-25',
            disaster: 'Kerala Relief',
            donor: 'Tata Trust',
            storageLocation: 'Warehouse A'
        },
        {
            id: 4,
            itemName: 'First Aid Kits',
            quantity: 100,
            unit: 'kits',
            category: 'Medical',
            receivedDate: '2025-04-22',
            disaster: 'Tamil Nadu Cyclone',
            donor: 'Apollo Hospitals',
            storageLocation: 'Medical Storage'
        },
        {
            id: 5,
            itemName: 'Tents',
            quantity: 30,
            unit: 'pieces',
            category: 'Shelter',
            receivedDate: '2025-04-20',
            disaster: 'Bihar Floods',
            donor: 'Infosys Foundation',
            storageLocation: 'Warehouse C'
        },
        {
            id: 6,
            itemName: 'Clothes',
            quantity: 300,
            unit: 'sets',
            category: 'Clothing',
            receivedDate: '2025-04-18',
            disaster: 'Uttarakhand',
            donor: 'Wipro Cares',
            storageLocation: 'Warehouse B'
        },
        {
            id: 7,
            itemName: 'Hygiene Kits',
            quantity: 150,
            unit: 'kits',
            category: 'Hygiene',
            receivedDate: '2025-04-15',
            disaster: 'Kerala Relief',
            donor: 'HUL Foundation',
            storageLocation: 'Warehouse A'
        }
    ]);

    const [filteredMaterials, setFilteredMaterials] = useState(materials);

    // Extract unique categories and disasters for filters
    const categories = [...new Set(materials.map(item => item.category))];
    const disasters = [...new Set(materials.map(item => item.disaster))];

    useEffect(() => {
        // Apply filters and search
        let results = materials;

        if (searchTerm) {
            results = results.filter(material =>
                material.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                material.donor.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (categoryFilter) {
            results = results.filter(material => material.category === categoryFilter);
        }

        if (disasterFilter) {
            results = results.filter(material => material.disaster === disasterFilter);
        }

        setFilteredMaterials(results);
    }, [searchTerm, categoryFilter, disasterFilter, materials]);

    // Calculate total quantity (weight) for display
    const totalQuantity = filteredMaterials.reduce((sum, item) => {
        // Only sum items with 'kg' unit or those without unit specification
        if (!item.unit || item.unit === 'kg') {
            return sum + item.quantity;
        }
        return sum;
    }, 0);

    const handleGoBack = () => {
        navigate('/admin/donations');
    };

    const clearFilters = () => {
        setSearchTerm('');
        setCategoryFilter('');
        setDisasterFilter('');
    };

    return (
        <Container fluid className="p-4">
            <Row className="mb-4">
                <Col>
                    <Button variant="outline-secondary" onClick={handleGoBack} className="me-2">
                        Back
                    </Button>
                    <h2 className="d-inline-block ms-3">Relief Material</h2>
                </Col>
            </Row>


            <Card>
                <Card.Body>
                    <Row className="mb-3">
                        <Col md={4}>
                            <Form.Group>
                                <Form.Control
                                    type="text"
                                    placeholder="Search by item name or donor"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </Form.Group>
                        </Col>
                        <Col md={3}>
                            <Form.Group>
                                <Form.Select
                                    value={categoryFilter}
                                    onChange={(e) => setCategoryFilter(e.target.value)}
                                >
                                    <option value="">All Categories</option>
                                    {categories.map((category, index) => (
                                        <option key={index} value={category}>{category}</option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </Col>
                        <Col md={3}>
                            <Form.Group>
                                <Form.Select
                                    value={disasterFilter}
                                    onChange={(e) => setDisasterFilter(e.target.value)}
                                >
                                    <option value="">All Disasters</option>
                                    {disasters.map((disaster, index) => (
                                        <option key={index} value={disaster}>{disaster}</option>
                                    ))}
                                </Form.Select>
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
                                <th>Item Name</th>
                                <th>Quantity</th>
                                <th>Category</th>
                                <th>Received Date</th>
                                <th>Disaster</th>
                                <th>Donor</th>
                                <th>Storage Location</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredMaterials.length > 0 ? (
                                filteredMaterials.map((material) => (
                                    <tr key={material.id}>
                                        <td>{material.id}</td>
                                        <td>{material.itemName}</td>
                                        <td>{material.quantity} {material.unit || ''}</td>
                                        <td>
                                            <span className={`badge bg-${material.category === 'Medical' ? 'danger' :
                                                    material.category === 'Food & Water' ? 'success' :
                                                        material.category === 'Shelter' ? 'primary' :
                                                            material.category === 'Clothing' ? 'info' :
                                                                material.category === 'Hygiene' ? 'warning' : 'secondary'
                                                }`}>
                                                {material.category}
                                            </span>
                                        </td>
                                        <td>{new Date(material.receivedDate).toLocaleDateString()}</td>
                                        <td>{material.disaster}</td>
                                        <td>{material.donor}</td>
                                        <td>{material.storageLocation}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" className="text-center">No materials found</td>
                                </tr>
                            )}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default ReliefMaterial;