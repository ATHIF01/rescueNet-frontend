import React, { useState } from 'react';
import '../assets/styles/contact.css';

function Contactus  () {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);

    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setSubmitted(false);
    }, 3000);
  };

  const { name, email, phone, subject, message } = formData;

  return (
    <div className="contact-container">
      <div className="contact-header">
        <div className="contact-heading">
          <h1>Contact ResqueNet</h1>
          <p>Get in touch with our disaster management team</p>
        </div>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <div className="contact-info-item">
            <div className="contact-icon">
              <i className="icon-location">📍</i>
            </div>
            <div className="contact-text">
              <h3>Our Location</h3>
              <p>123 Emergency Avenue, Rescue City, RC 10001</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-icon">
              <i className="icon-phone">📞</i>
            </div>
            <div className="contact-text">
              <h3>Phone Number</h3>
              <p>Emergency: +1 (555) 911-0000</p>
              <p>Office: +1 (555) 123-4567</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-icon">
              <i className="icon-email">✉️</i>
            </div>
            <div className="contact-text">
              <h3>Email Address</h3>
              <p>help@resquenet.org</p>
              <p>info@resquenet.org</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-icon">
              <i className="icon-hours">🕒</i>
            </div>
            <div className="contact-text">
              <h3>Operating Hours</h3>
              <p>Emergency Response: 24/7</p>
              <p>Administrative Office: Mon-Fri, 9am-5pm</p>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          {submitted ? (
            <div className="form-success-message">
              <h3>Thank you for reaching out!</h3>
              <p>We have received your message and will get back to you shortly.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <select
                  id="subject"
                  name="subject"
                  value={subject}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="emergency">Report Emergency</option>
                  <option value="assistance">Request Assistance</option>
                  <option value="volunteer">Volunteer Opportunities</option>
                  <option value="donation">Donations & Support</option>
                  <option value="media">Media Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={message}
                  onChange={handleInputChange}
                  placeholder="Please provide details about your inquiry..."
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-button">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="contact-map">
        <h3>Find Us On The Map</h3>
        <div className="map-placeholder">
          <img
            src="./src/assets/images/carousel/32.jpg"
            alt="Map location of ResqueNet headquarters"
          />
        </div>
      </div>
    </div>
  );
};

export default Contactus;
