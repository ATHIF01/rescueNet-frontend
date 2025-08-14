import React from 'react';
import { useNavigate } from 'react-router-dom';
// import '../assets/styles/donation.css';

function DonationOptions ()  {
  const navigate = useNavigate();

  const handleDonateClick = (donationType) => {
    // Navigate to the corresponding component
    navigate(`/donate/${donationType}`);
  };

  return (
    <div className="make-a-difference-section mb-5">
      <h3 className="mb-4">Make a Difference</h3>
      <div className="row g-3">
        <div className="col-md-4">
          <div className="card donation-card">
            <div className="card-body">
              <div className="donation-icon">
                <span role="img" aria-label="money">💰</span>
              </div>
              <h5 className="card-title">Donate Money</h5>
              <p className="card-text">
                Financial support for disaster relief operations, medicine, food, and shelter.
              </p>
              <button 
                className="btn btn-danger donation-btn money"
                onClick={() => handleDonateClick('money')}
              >
                Donate Now
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card donation-card">
            <div className="card-body">
              <div className="donation-icon">
                <span role="img" aria-label="blood">🩸</span>
              </div>
              <h5 className="card-title">Donate Blood</h5>
              <p className="card-text">
                Critical blood supplies needed for disaster victims. Your donation saves lives.
              </p>
              <button 
                className="btn btn-danger donation-btn blood"
                onClick={() => handleDonateClick('blood')}
              >
                Donate Now
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card donation-card">
            <div className="card-body">
              <div className="donation-icon">
                <span role="img" aria-label="supplies">👕</span>
              </div>
              <h5 className="card-title">Donate Supplies</h5>
              <p className="card-text">
                Essential items like clothing, blankets, food, and hygiene products for affected areas.
              </p>
              <button 
                className="btn btn-danger donation-btn supplies"
                onClick={() => handleDonateClick('supplies')}
              >
                Donate Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationOptions;