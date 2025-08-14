import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import '../../assets/styles/sidebar.css'
function Sidebar  ({ links })  {
  return(
    <>
    <div className="bg-warning text-black p-3 vh-100" style={{ width: '250px' }}>
    <Nav className="flex-column">
      {links.map((link, index) => (
        <Nav.Link
          as={Link}
          to={link.path}
          key={index}
          className="text-black mb-3"
          style={{ fontSize: '17px', fontWeight: '500' }}
        >
          {link.name}
        </Nav.Link>
      ))}
    </Nav>
  </div>
    </>
  )
  
};

export default Sidebar;
