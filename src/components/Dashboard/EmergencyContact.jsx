import React from 'react';
import '../../assets/styles/emergency.css';
import { FaPhoneAlt, FaAmbulance, FaFireExtinguisher, FaHospital, FaShieldAlt } from 'react-icons/fa';



function EmergencyContact  ()  {
  const emergencyContacts = [
  {
    name: 'National Disaster Helpline',
    number: '108',
    icon: <FaShieldAlt />,
  },
  {
    name: 'Police',
    number: '100',
    icon: <FaPhoneAlt />,
  },
  {
    name: 'Fire Department',
    number: '101',
    icon: <FaFireExtinguisher />,
  },
  {
    name: 'Ambulance',
    number: '102',
    icon: <FaAmbulance />,
  },
  {
    name: 'Hospital Emergency',
    number: '112',
    icon: <FaHospital />,
  },
];
  return (
    <div className="emergency-contacts-section mb-5">
      <h3 className="mb-4">Emergency Contacts</h3>
      <div className="row">
        {emergencyContacts.map((contact, index) => (
          <div key={index} className="col-md-4 mb-3">
            <div className="contact-card">
              <div className="icon">{contact.icon}</div>
              <div>
                <h5>{contact.name}</h5>
                <p><strong>{contact.number}</strong></p>
              </div>
              <a href={`tel:${contact.number}`} className="call-button">Call</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmergencyContact;
