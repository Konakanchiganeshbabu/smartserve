import React, { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Cookies from "js-cookie";
import { IoCloseOutline, IoStar, IoShieldCheckmark, IoBriefcaseOutline, IoTimeOutline } from "react-icons/io5";
import { ThreeDots } from 'react-loader-spinner';
import Popup from "reactjs-popup";
import API_BASE_URL from '../../config';
import "./index.css";

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
};

const ServiceProviders = () => {
  const navigate = useNavigate();
  const { serviceName } = useParams();
  const [providersList, setProvidersList] = useState([]);
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
  const [problemDescription, setProblemDescription] = useState("");
  const [urgency, setUrgency] = useState("Regular");
  const [isBookingInProgress, setIsBookingInProgress] = useState(false);

  const fetchMatchingProviders = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress);
    try {
      const token = Cookies.get("smartserve_token");
      const response = await fetch(`${API_BASE_URL}/providers/match/${serviceName}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
      });

      if (response.ok) {
        const data = await response.json();
        setProvidersList(data);
        setApiStatus(apiStatusConstants.success);
      } else {
        setApiStatus(apiStatusConstants.failure);
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure);
    }
  }, [serviceName]);

  useEffect(() => {
    if (serviceName) fetchMatchingProviders();
  }, [fetchMatchingProviders, serviceName]);

  const handleBookingSubmit = async (providerId, closePopup) => {
    if (!problemDescription.trim()) {
      alert("Please describe your issue");
      return;
    }
    setIsBookingInProgress(true);
    try {
      const token = Cookies.get("smartserve_token");
      const response = await fetch(`${API_BASE_URL}/bookings/create`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ providerId, serviceName, description: problemDescription, urgency })
      });

      if (response.ok) {
        alert("Booking Confirmed!");
        setProblemDescription("");
        closePopup();
      } else {
        alert("Booking failed. Try again.");
      }
    } catch (error) {
      alert("Something went wrong.");
    } finally {
      setIsBookingInProgress(false);
    }
  };

  const renderFailureView = () => (
    <div className="sp-error-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-products-error-view.png"
        alt="failure"
        className="sp-failure-img"
      />
      <h1 className="sp-failure-heading-text">Oops! Something Went Wrong</h1>
      <p className="sp-failure-description">
        We are having some trouble matching you with experts. Please try again.
      </p>
      <button className="sp-retry-btn" onClick={fetchMatchingProviders}>Retry</button>
    </div>
  );

  const renderSuccessView = () => (
    <>
      {providersList.length === 0 ? (
        <div className="sp-no-results-view">
          <img
            src="https://support.profoto.com/assets/cdn/portal/images/no-results.png"
            className="sp-no-results-img"
            alt="no experts"
          />
          <h1 className="sp-no-results-heading">No Experts Found</h1>
          <p className="sp-no-results-description">
            We couldn't find any experts in your area for {serviceName} yet. Please check back later.
          </p>
        </div>
      ) : (
        <div className="sp-providers-grid">
          {providersList.map((provider) => (
            <div key={provider._id} className="sp-provider-card">
              <div className="sp-card-header">
                <div className="sp-provider-main-info">
                  <img 
                    src={provider.profileImage || "https://img.freepik.com/premium-vector/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3485.jpg"} 
                    className="sp-modern-avatar" 
                    alt="profile" 
                  />
                  <div className="sp-name-sec">
                    <h4>{provider.name}</h4>
                    <span className="sp-verified-tag"><IoShieldCheckmark /> Verified Expert</span>
                  </div>
                </div>
                <div className="sp-rating-badge">
                  <IoStar className="sp-star-icon" />
                  <span>{provider.rating > 0 ? provider.rating.toFixed(1) : "0.0"} ({provider.reviewsCount} reviews)</span>
                </div>
              </div>

              <div className="sp-card-body">
                <div className="sp-stat-item">
                  <IoBriefcaseOutline className="sp-stat-icon" />
                  <div>
                    <p className="sp-stat-label">Experience</p>
                    <p className="sp-stat-value">{provider.experience || 0} Years</p>
                  </div>
                </div>
                <div className="sp-stat-divider"></div>
                <div className="sp-stat-item">
                  <IoTimeOutline className="sp-stat-icon" />
                  <div>
                    <p className="sp-stat-label">Jobs Done</p>
                    <p className="sp-stat-value">{provider.completedJobsCount || 0}+</p>
                  </div>
                </div>
              </div>

              <div className="sp-card-footer">
                 <Popup
                  modal
                  trigger={<button className="sp-book-btn">Book Now</button>}
                >
                  {close => (
                    <div className="sp-modal-overlay">
                      <div className="sp-modal-content">
                        <button className="sp-modal-close-btn" onClick={close}><IoCloseOutline /></button>
                        <div className="sp-modal-header">
                          <h3>Book {serviceName} Expert</h3>
                          <p>Assigning: <strong>{provider.name}</strong></p>
                        </div>
                        <div className="sp-modal-edit-form">
                          <label className="sp-modal-label">Describe your issue</label>
                          <textarea 
                            className="sp-booking-textarea" 
                            rows="4" 
                            value={problemDescription}
                            onChange={(e) => setProblemDescription(e.target.value)}
                            placeholder="Describe the problem here..."
                          />
                          <label className="sp-modal-label">Urgency</label>
                          <select className="sp-booking-select" value={urgency} onChange={(e) => setUrgency(e.target.value)}>
                            <option value="Regular">Regular (Within 24hrs)</option>
                            <option value="Urgent">Urgent (Immediate)</option>
                          </select>
                          <button 
                            className="sp-confirm-booking-btn"
                            disabled={isBookingInProgress}
                            onClick={() => handleBookingSubmit(provider._id, close)}
                          >
                            {isBookingInProgress ? "Processing..." : "Confirm & Book"}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </Popup>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );

  return (
    <div className="sp-providers-page">
      <header className="sp-navbar">
        <img src="https://res.cloudinary.com/drcu7ebsn/image/upload/v1770739207/smartserve_logo_pico5l.png" className="sp-nav-logo" alt="logo" onClick={() => navigate("/")} />
        <button className="sp-back-nav-btn" onClick={() => navigate(-1)}>← Back</button>
      </header>
      <div className="sp-container">
        <h2 className="sp-providers-title">Choose your <span>{serviceName}</span></h2>
        {apiStatus === apiStatusConstants.inProgress && (
          <div className="sp-loader-container"><ThreeDots color="#10609d" /></div>
        )}
        {apiStatus === apiStatusConstants.failure && renderFailureView()}
        {apiStatus === apiStatusConstants.success && renderSuccessView()}
      </div>
    </div>
  );
};

export default ServiceProviders;