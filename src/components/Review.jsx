import React, { useState } from "react";
import { Star, User, Calendar, ArrowRight } from "lucide-react";
import '../assets/styles/reviews.css'

function Review() {
  // Sample reviews
  const reviews = [
    {
      id: 1,
      category: "Disaster Alerts",
      content: "The disaster alerts have been a lifesaver! I get timely updates on what's happening in my area, which helps me stay safe.",
      author: "John D.",
      date: "2025-05-01",
      rating: 5
    },
    {
      id: 2,
      category: "Blood Donations",
      content: "It was so easy to find a blood donation center near me. I was able to contribute and help those in need during the crisis.",
      author: "Sarah T.",
      date: "2025-05-05",
      rating: 4
    },
    {
      id: 3,
      category: "Volunteer Opportunities",
      content: "I joined a volunteer team for rescue missions, and it was an incredibly rewarding experience. I'm proud to help those in need.",
      author: "Michael R.",
      date: "2025-05-10",
      rating: 5
    }
  ];

  // State to track hover effects
  const [hoveredCard, setHoveredCard] = useState(null);

  // Redirect to login page
  const redirectToLogin = () => {
    // Normally would use router navigation
    console.log("Redirecting to /login");
    window.location.href = '/login';
  };

  // Render stars for ratings
  const renderStars = (count) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star 
        key={index} 
        size={18} 
        className={index < count ? "star-filled" : "star-empty"} 
      />
    ));
  };

  return (
    <div className="reviews-container">
      <div className="reviews-wrapper">
        <div className="reviews-card">
          {/* Header Section */}
          <div className="reviews-header">
            <h2 className="reviews-title">Customer Testimonials</h2>
            <p className="reviews-subtitle">
              Read what our community has to say about our emergency response services
            </p>
          </div>
          
          {/* Main Content */}
          <div className="reviews-content">
            {/* Add Review Button */}
            <div className="review-button-container">
              <button 
                onClick={redirectToLogin}
                className="share-review-button"
              >
                <span>Share Your Experience</span>
                <ArrowRight size={18} className="arrow-icon" />
              </button>
            </div>
            
            {/* Reviews Display */}
            <div className="reviews-grid">
              {reviews.map((review) => (
                <div 
                  key={review.id} 
                  className={`review-card ${hoveredCard === review.id ? "review-card-hovered" : ""}`}
                  onMouseEnter={() => setHoveredCard(review.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="review-card-header">
                    <div className="review-card-top">
                      <span className="review-category-badge">
                        {review.category}
                      </span>
                      <div className="review-stars">{renderStars(review.rating)}</div>
                    </div>
                  </div>
                  <div className="review-card-body">
                    <p className="review-content">"{review.content}"</p>
                    <div className="review-meta">
                      <div className="review-author">
                        <User size={16} className="review-icon" />
                        <p>{review.author}</p>
                      </div>
                      <div className="review-date">
                        <Calendar size={16} className="review-icon" />
                        <p>{review.date}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {reviews.length === 0 && (
              <div className="no-reviews">
                <p>No reviews yet. Be the first to share your experience!</p>
              </div>
            )}
          </div>
          
          {/* Footer Section */}
          <div className="reviews-footer">
            <p>
              Your feedback helps us improve our emergency response services
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Review;