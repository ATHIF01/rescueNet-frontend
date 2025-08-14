import React from 'react';
import { Row, Col, Table, Button, Form } from 'react-bootstrap';
import'../../assets/styles/admin/manageuser.css'
function ManageUsers ()  {
  return (
    <div>
      <h2 className="mb-4">Registered Users</h2>
      
      <Row className="mb-3">
        <Col md={6}>
          <Form.Control type="text" placeholder="Search users..." />
        </Col>
        <Col md={3}>
          <Form.Select>
            <option>All Users</option>
            <option>Active</option>
            <option>Blocked</option>
          </Form.Select>
        </Col>
        <Col md={3}>
          <Button variant="primary">Search</Button>
        </Col>
      </Row>
      
      <Row>
        <Col md={12}>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Rahul Verma</td>
                <td>rahul@example.com</td>
                <td>Active</td>
                <td>
                  <Button variant="danger" size="sm">Block</Button>
                </td>
              </tr>
              <tr>
                <td>2</td>
                <td>Priya Singh</td>
                <td>priya@example.com</td>
                <td>Active</td>
                <td>
                  <Button variant="danger" size="sm">Block</Button>
                </td>
              </tr>
              <tr>
                <td>3</td>
                <td>Amit Kumar</td>
                <td>amit@example.com</td>
                <td>Blocked</td>
                <td>
                  <Button variant="success" size="sm">Unblock</Button>
                </td>
              </tr>
            </tbody>
          </Table>
        </Col>
      </Row>
    </div>
  );
};

export default ManageUsers;