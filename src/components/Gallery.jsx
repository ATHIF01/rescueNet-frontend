import React, { useState } from 'react';
import '../assets/styles/gallery.css';

function Gallery  ()  {
  const [activeCategory, setActiveCategory] = useState('all');

  const galleryItems = [
    {
      id: 1,
      category: 'rescue',
      image: './src/assets/images/carousel/20.webp',
      title: 'Emergency Rescue Operation',
      description: 'Team rescuing flood victims in Chennai region'
    },
    {
      id: 2,
      category: 'equipment',
      image: './src/assets/images/carousel/21.jpg',
      title: 'Advanced Rescue Equipment',
      description: 'New technology deployed for earthquake response'
    },
    {
      id: 3,
      category: 'training',
      image: './src/assets/images/carousel/22.webp',
      title: 'First Responder Training',
      description: 'Training session for emergency response teams'
    },
    {
      id: 4,
      category: 'rescue',
      image: './src/assets/images/carousel/23.png',
      title: 'Wildfire Evacuation',
      description: 'Coordinated evacuation during forest fires'
    },
    {
      id: 5,
      category: 'equipment',
      image: './src/assets/images/carousel/25.jpg',
      title: 'Medical Supply Delivery',
      description: 'Drone delivery of essential medical supplies'
    },
    {
      id: 6,
      category: 'training',
      image: './src/assets/images/carousel/26.jpg',
      title: 'Community Preparedness',
      description: 'Local community disaster management workshop'
    },
    {
      id: 7,
      category: 'rescue',
      image: './src/assets/images/carousel/27.jpg',
      title: 'Coastal Rescue',
      description: 'Marine rescue operations during cyclone'
    },
    {
      id: 8,
      category: 'equipment',
      image: './src/assets/images/carousel/28.jpg',
      title: 'Communication Systems',
      description: 'Setting up emergency communication network'
    }
  ];

  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="gallery-container">
      <div className="gallery-heading">
        <div className="gallery-description">
          <h1>ResqueNet in Action</h1>
          <p>View our disaster management operations, equipment and training activities</p>
        </div>
      </div>

      <div className="gallery-filter">
        <button
          className={activeCategory === 'all' ? 'active' : ''}
          onClick={() => setActiveCategory('all')}
        >
          All
        </button>
        <button
          className={activeCategory === 'rescue' ? 'active' : ''}
          onClick={() => setActiveCategory('rescue')}
        >
          Rescue Operations
        </button>
        <button
          className={activeCategory === 'equipment' ? 'active' : ''}
          onClick={() => setActiveCategory('equipment')}
        >
          Equipment
        </button>
        <button
          className={activeCategory === 'training' ? 'active' : ''}
          onClick={() => setActiveCategory('training')}
        >
          Training
        </button>
      </div>

      <div className="gallery-grid">
        {filteredItems.map((item) => (
          <div key={item.id} className="gallery-item">
            <div className="gallery-image-container">
              <img src={item.image} alt={item.title} className="gallery-image" />
              <div className="gallery-overlay">
                <div className="gallery-category">{item.category}</div>
                <a href="#" className="gallery-view-btn">View Details</a>
              </div>
            </div>
            <div className="gallery-content">
              <h3 className="gallery-title">{item.title}</h3>
              <p className="gallery-text">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
