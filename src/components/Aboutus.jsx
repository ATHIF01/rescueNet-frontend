import React, { useState } from 'react';
import '../assets/styles/about.css';

function AboutUs  ()  {
  const [activeTab, setActiveTab] = useState('mission');

  const teamMembers = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      position: 'Director of Operations',
      bio: 'With over 15 years of experience in disaster response, Dr. Johnson has led emergency missions across 20 countries.',
      image: '/api/placeholder/150/150'
    },
    {
      id: 2,
      name: 'Michael Chen',
      position: 'Chief of Technical Rescue',
      bio: 'Former fire captain specializing in urban search and rescue with expertise in collapsed structure operations.',
      image: '/api/placeholder/150/150'
    },
    {
      id: 3,
      name: 'Amina Patel',
      position: 'Emergency Medical Coordinator',
      bio: 'Board-certified emergency physician with specialized training in disaster medicine and field hospital setup.',
      image: '/api/placeholder/150/150'
    },
    {
      id: 4,
      name: 'Carlos Rodriguez',
      position: 'Logistics Manager',
      bio: 'Supply chain expert ensuring critical resources reach disaster zones quickly under challenging conditions.',
      image: '/api/placeholder/150/150'
    }
  ];

  const milestones = [
    {
      id: 1,
      year: '2010',
      title: 'ResqueNet Founded',
      description: 'Established to provide rapid response to natural disasters with an initial team of 12 specialists.'
    },
    {
      id: 2,
      year: '2013',
      title: 'First International Deployment',
      description: 'Responded to the Southeast Asian tsunami, providing medical aid and search & rescue operations.'
    },
    {
      id: 3,
      year: '2016',
      title: 'Disaster Tech Innovation',
      description: 'Launched our proprietary emergency response coordination system, improving deployment time by 40%.'
    },
    {
      id: 4,
      year: '2019',
      title: 'Training Academy',
      description: 'Opened ResqueNet Academy to train disaster management professionals and community volunteers.'
    },
    {
      id: 5,
      year: '2022',
      title: 'Global Network Expansion',
      description: 'Expanded operations to maintain response teams on 5 continents, reducing response time to under 12 hours.'
    }
  ];

  return (
    <div className="about-container">
      <div className="about-hero">
        <div className="about-hero-content">
          <h1>About ResqueNet</h1>
          <p>Dedicated to saving lives through rapid disaster response and community preparedness</p>
        </div>
      </div>

      <div className="about-tabs">
        <button className={activeTab === 'mission' ? 'active' : ''} onClick={() => setActiveTab('mission')}>
          Our Mission
        </button>
        <button className={activeTab === 'story' ? 'active' : ''} onClick={() => setActiveTab('story')}>
          Our Story
        </button>
        <button className={activeTab === 'team' ? 'active' : ''} onClick={() => setActiveTab('team')}>
          Our Team
        </button>
      </div>

      <div className="about-content">
        {activeTab === 'mission' && (
          <div className="about-mission">
            <div className="mission-content">
              <h2>Our Mission & Values</h2>
              <p className="mission-statement">
                ResqueNet exists to provide rapid, coordinated response to disasters worldwide, 
                minimize suffering, and strengthen community resilience through preparedness and education.
              </p>

              <div className="mission-values">
                <div className="value-item">
                  <div className="value-icon">⚡</div>
                  <h3>Rapid Response</h3>
                  <p>We deploy within hours to disasters anywhere in the world, bringing specialized teams and equipment.</p>
                </div>
                <div className="value-item">
                  <div className="value-icon">🤝</div>
                  <h3>Community Focus</h3>
                  <p>We work with local communities, respecting their needs and empowering their recovery efforts.</p>
                </div>
                <div className="value-item">
                  <div className="value-icon">🛠️</div>
                  <h3>Innovation</h3>
                  <p>We continually develop and deploy new technologies to improve disaster response effectiveness.</p>
                </div>
                <div className="value-item">
                  <div className="value-icon">🌍</div>
                  <h3>Global Network</h3>
                  <p>We maintain strategic partnerships with organizations worldwide for coordinated disaster response.</p>
                </div>
              </div>
            </div>

            <div className="mission-stats">
              <div className="stat-item">
                <span className="stat-number">150+</span>
                <span className="stat-label">Disaster Responses</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">45</span>
                <span className="stat-label">Countries Served</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">500k+</span>
                <span className="stat-label">People Assisted</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">3,000+</span>
                <span className="stat-label">Trained Responders</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'story' && (
          <div className="about-story">
            <div className="story-content">
              <h2>Our Story</h2>
              <p className="story-intro">
                Founded in 2010 in response to increasing global natural disasters, 
                ResqueNet has grown from a small team of dedicated emergency responders 
                to a global network of disaster management professionals.
              </p>

              <div className="timeline">
                {milestones.map((milestone) => (
                  <div key={milestone.id} className="timeline-item">
                    <div className="timeline-marker">
                      <span className="timeline-year">{milestone.year}</span>
                    </div>
                    <div className="timeline-content">
                      <h3>{milestone.title}</h3>
                      <p>{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'team' && (
          <div className="about-team">
            <h2>Meet Our Leadership Team</h2>
            <p className="team-intro">
              Our diverse team of experts brings decades of combined experience in emergency response, 
              disaster medicine, logistics, and community resilience building.
            </p>

            <div className="team-grid">
              {teamMembers.map((member) => (
                <div key={member.id} className="team-member">
                  <div className="member-image">
                    <img src={member.image} alt={member.name} />
                  </div>
                  <div className="member-info">
                    <h3>{member.name}</h3>
                    <h4>{member.position}</h4>
                    <p>{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="join-team">
              <h3>Join Our Team</h3>
              <p>Passionate about making a difference in disaster response? Explore career and volunteer opportunities with ResqueNet.</p>
              <button className="join-button">View Opportunities</button>
            </div>
          </div>
        )}
      </div>

      <div className="about-partners">
        <h2>Our Partners</h2>
        <p>Working together with global organizations to improve disaster response effectiveness</p>

        <div className="partners-grid">
          <div className="partner-logo">
            <img src="./src/assets/images/carousel/34.jpg" style={{ width: "500px", height: "300px" }} alt="Partner Organization" />
          </div>
          <div className="partner-logo">
            <img src="./src/assets/images/carousel/35.png" style={{ width: "500px", height: "300px" }} alt="Partner Organization" />
          </div>
          <div className="partner-logo">
            <img src="./src/assets/images/carousel/36.jpg" style={{ width: "500px", height: "300px" }} alt="Partner Organization" />
          </div>
          <div className="partner-logo">
            <img src="./src/assets/images/carousel/37.jpeg" style={{ width: "500px", height: "300px" }} alt="Partner Organization" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
