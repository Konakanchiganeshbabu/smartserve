import { useState } from 'react';
import Popup from 'reactjs-popup';
import { IoClose } from "react-icons/io5";
import Cookies from "js-cookie";
import { ThreeDots } from 'react-loader-spinner';
import API_BASE_URL from '../../config';
import './index.css'

const RatingModal = ({ providerName, providerId, bookingId, onReviewSuccess }) => {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (close) => {
    if (rating === 0) {
      alert("Please select a star rating");
      return;
    }

    setIsSubmitting(true);
    const token = Cookies.get("smartserve_token");

    try {
      const response = await fetch(`${API_BASE_URL}/bookings/review`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          bookingId,
          providerId,
          rating,
          review
        })
      });

      if (response.ok) {
        alert("Review stored successfully! Thank you.");
        onReviewSuccess(); // This calls fetchBookings in UserBookings.js
        close();
      } else {
        alert("Failed to save review. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting review:", error);
      alert("Server error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Popup
      modal
      trigger={<button className="rebook-btn">Give Rating</button>}
      overlayStyle={{ background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      {close => (
        <div className="modal-content">
          <button className="close-x" onClick={close} aria-label="close" disabled={isSubmitting}>
            <IoClose />
          </button>
          
          <div className="modal-body">
            <h3 className="modal-title">Rate {providerName}</h3>
            
            <div className="stars-container">
              {[1, 2, 3, 4, 5].map((num) => (
                <span 
                  key={num} 
                  className={`star-input ${rating >= num ? 'filled' : ''}`}
                  onClick={() => !isSubmitting && setRating(num)}
                >
                  ★
                </span>
              ))}
            </div>

            <textarea 
              placeholder="How was your experience with our service?"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              className="review-box"
              disabled={isSubmitting}
            />

            <button 
              className="submit-btn" 
              onClick={() => handleSubmit(close)}
              disabled={isSubmitting}
            >
              {isSubmitting ? <ThreeDots color="#ffffff" height={20} width={40} /> : "Submit Review"}
            </button>
          </div>
        </div>
      )}
    </Popup>
  );
};

export default RatingModal;