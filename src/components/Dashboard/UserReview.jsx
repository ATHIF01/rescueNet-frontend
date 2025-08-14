import { useState } from "react";
// Import the CSS file
import '../../assets/styles/userreview.css';
import Image from '../../assets/images/carousel/review.jpg'

function UserReview ()  {
  // Review categories
  const categories = [
    "Disaster Alerts",
    "Blood Donations",
    "Volunteer Opportunities",
    "Emergency Response",
    "Community Support",
    "Other"
  ];

  // State management
  const [notification, setNotification] = useState(null);
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [errors, setErrors] = useState({});

  // Form validation
  const validateForm = () => {
    const newErrors = {};
    if (!category) newErrors.category = "Please select a category";
    if (!content || content.length < 10) newErrors.content = "Please enter a review (min 10 characters)";
    if (!author) newErrors.author = "Please enter your name";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // In a real app, you would send this data to your API
      const newReview = {
        category,
        content,
        author,
        rating,
        date: new Date().toISOString().split('T')[0]
      };
      
      console.log("Review submitted:", newReview);
      
      // Show notification
      setNotification("Review submitted successfully!");
      setTimeout(() => setNotification(null), 3000);
      
      // Reset form
      setCategory("");
      setContent("");
      setAuthor("");
      setRating(5);
    }
  };

  return (
    <div className="review-container">
      <div className="review-layout">
        {/* Left side - Image */}
        <div className="review-image-container">
          <img 
            src={Image}
            alt="Disaster Relief Services" 
            className="review-image"
          />
        </div>
        
        {/* Right side - Review Form */}
        <div className="review-form-container">
          {/* Header Banner */}
          <div className="review-header">
            <h2 className="review-title">Submit Your Review</h2>
            <p className="review-subtitle">Share your experience with our disaster relief services</p>
          </div>
          
          <div className="review-form-wrapper">
            {/* Notification */}
            {notification && (
              <div className="notification">
                <div className="check-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="white" viewBox="0 0 16 16">
                    <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
                  </svg>
                </div>
                <p>{notification}</p>
              </div>
            )}
            
            {/* Review Form */}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={`form-select ${errors.category ? "input-error" : ""}`}
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                {errors.category && <p className="error-message">{errors.category}</p>}
              </div>
              
              <div className="form-group">
                <label className="form-label">Your Rating</label>
                <div className="rating-container">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className={`star-btn ${star <= rating ? "star-filled" : "star-empty"}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="form-group">
                <label className="form-label">Your Review</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className={`form-textarea ${errors.content ? "input-error" : ""}`}
                  placeholder="Share your experience..."
                ></textarea>
                {errors.content && <p className="error-message">{errors.content}</p>}
              </div>
              
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className={`form-input ${errors.author ? "input-error" : ""}`}
                  placeholder="Enter your name"
                />
                {errors.author && <p className="error-message">{errors.author}</p>}
              </div>
              
              <div className="submit-btn-container">
                <button
                  type="submit"
                  className="submit-btn"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserReview; 