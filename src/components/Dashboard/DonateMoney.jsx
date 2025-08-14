import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import '../../assets/styles/userDonation.css'

function DonateMoney () {
    const navigate = useNavigate();
    const [paymentMethod, setPaymentMethod] = useState('');
    const [amount, setAmount] = useState('');
    const [customAmount, setCustomAmount] = useState('');
    const [donorInfo, setDonorInfo] = useState({
        name: '',
        email: '',
        phone: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setDonorInfo({
            ...donorInfo,
            [name]: value
        });
    };

    const handleBack = () => {
        navigate('/');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Process donation (this would connect to your payment processing system)
        alert('Thank you for your donation!');
        navigate('/');
    };

    return (
        <div className="container py-5">
            <div className="card donate-money-card">
                <div className="card-header bg-danger text-white">
                    <div className="d-flex justify-content-between align-items-center">
                        <h3 className="mb-0">Donate Money</h3>
                        <button className="btn btn-warning" onClick={handleBack}>
                            Back
                        </button>
                    </div>
                </div>
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        {/* Donor Information */}
                        <div className="mb-4">
                            <h5 className="form-section-title">Your Information</h5>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label htmlFor="name" className="form-label">Full Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="name"
                                        name="name"
                                        value={donorInfo.name}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label htmlFor="email" className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        id="email"
                                        name="email"
                                        value={donorInfo.email}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div className="col-md-6">
                                    <label htmlFor="phone" className="form-label">Phone</label>
                                    <input
                                        type="tel"
                                        className="form-control"
                                        id="phone"
                                        name="phone"
                                        value={donorInfo.phone}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>
                        </div>

                         {/* Donation Amount */}
                        <div className="mb-4">
                            
                                    <div className="mt-3">
                                        <label htmlFor="customAmount" className="form-label">Enter Custom Amount ($)</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            id="customAmount"
                                            value={customAmount}
                                            onChange={(e) => setCustomAmount(e.target.value)}
                                            min="1"
                                            required
                                        />
                                    </div>
                                
                        
                        </div> 

                        

                        {/* Payment Method */}
                        <div className="mb-4">
                            <h5 className="form-section-title">Payment Method</h5>
                            <select
                                className="form-select mb-3"
                                value={paymentMethod}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                                required
                            >
                                <option value="">Select payment method</option>
                                <option value="card">Credit/Debit Card</option>
                                <option value="gpay">Google Pay</option>
                                {/* <option value="bank">Bank Transfer</option> */}
                                {/* <option value="paypal">PayPal</option> */}
                            </select>

                           

                            {paymentMethod === 'card' && (
                                <div className="card-payment-form">
                                    <div className="row g-3">
                                        <div className="col-12">
                                            <label htmlFor="cardName" className="form-label">Name on Card</label>
                                            <input type="text" className="form-control" id="cardName" required />
                                        </div>
                                        <div className="col-12">
                                            <label htmlFor="cardNumber" className="form-label">Card Number</label>
                                            <input type="text" className="form-control" id="cardNumber" placeholder="XXXX XXXX XXXX XXXX" required />
                                        </div>
                                        <div className="col-md-6">
                                            <label htmlFor="expiry" className="form-label">Expiry Date</label>
                                            <input type="text" className="form-control" id="expiry" placeholder="MM/YY" required />
                                        </div>
                                        <div className="col-md-6">
                                            <label htmlFor="cvv" className="form-label">CVV</label>
                                            <input type="text" className="form-control" id="cvv" placeholder="XXX" required />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {paymentMethod === 'gpay' && (
                                <div className="gpay-section text-center">
                                    <div className="qr-code-container">
                                        <img src="/path/to/gpay-qr.png" alt="Google Pay QR Code" className="qr-code-img" />
                                        <p className="mt-2">Scan this QR code with Google Pay app</p>
                                    </div>
                                </div>
                            )}

                            {paymentMethod === 'bank' && (
                                <div className="bank-transfer-section">
                                    <div className="alert alert-info">
                                        <h6>Bank Transfer Details</h6>
                                        <p className="mb-1"><strong>Account Name:</strong> Disaster Relief Fund</p>
                                        <p className="mb-1"><strong>Account Number:</strong> 12345678900</p>
                                        <p className="mb-1"><strong>Bank Name:</strong> First National Bank</p>
                                        <p className="mb-1"><strong>IFSC Code:</strong> FNBK0012345</p>
                                        <p className="mb-0"><strong>Reference:</strong> Please use "Donation" as reference</p>
                                    </div>
                                </div>
                            )}

                            {paymentMethod === 'paypal' && (
                                <div className="paypal-section text-center">
                                    <button type="button" className="btn btn-primary paypal-btn">
                                        <i className="fab fa-paypal me-2"></i> Pay with PayPal
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="d-grid">
                            <button type="submit" className="btn btn-danger btn-lg">Complete Donation</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default DonateMoney;
