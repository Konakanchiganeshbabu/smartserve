import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { ThreeDots } from 'react-loader-spinner';
import CancelModal from "../CancelModal";
import RatingModal from "../RatingModal";
import API_BASE_URL from '../../config';
import "./index.css";

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
};

const UserBookings = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Upcoming");
  const [allBookings, setAllBookings] = useState([]);
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);

  const fetchBookings = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress);
    try {
      const token = Cookies.get("smartserve_token");
      const response = await fetch(`${API_BASE_URL}/user/bookings`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const data = await response.json();
        setAllBookings(data);
        setApiStatus(apiStatusConstants.success);
      } else {
        setApiStatus(apiStatusConstants.failure);
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure);
    }
  }, []);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  // Filtering logic
  const upcomingBookings = allBookings.filter(b => ["Pending", "Accepted"].includes(b.status));
  const completedBookings = allBookings.filter(b => ["Completed", "Cancelled"].includes(b.status));
  const displayList = activeTab === "Upcoming" ? upcomingBookings : completedBookings;

  const renderNoBookingsView = () => (
    <div className="ub-no-bookings-view">
      <img
        src="https://img.freepik.com/free-vector/flat-tired-employee-worker-with-work-problems-burnout-low-battery-level-exhausted-businessman-overwork-stressful-job-with-deadline-multitasking-fatigued-office-man-with-emotional-tension_88138-824.jpg?semt=ais_hybrid&w=740&q=80"
        alt="no bookings"
        className="ub-no-bookings-img"
      />
      <h1 className="ub-no-bookings-heading">No Active Bookings</h1>
      <p className="ub-no-bookings-description">
        You don't have any {activeTab.toLowerCase()} bookings at the moment. 
        Need help with something? Book a service now!
      </p>
      <button className="ub-book-now-btn" onClick={() => navigate("/services")}>
        Book a Service
      </button>
    </div>
  );

  const renderSuccessView = () => (
    <>
      <div className="tabs-container">
        {["Upcoming", "Completed"].map(tab => (
          <button 
            key={tab} 
            className={`tab-btn ${activeTab === tab ? "active" : ""}`} 
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {displayList.length === 0 ? (
        renderNoBookingsView()
      ) : (
        <div className="bookings-list">
          {displayList.map((booking) => (
            <div key={booking._id} className={`booking-card status-${booking.status.toLowerCase()}`}>
              <div className="card-main-content">
                <img 
                  src={booking.providerId?.profileImage || "https://img.freepik.com/premium-vector/default-avatar-profile-icon_561158-3485.jpg"} 
                  alt="profile" 
                  className="provider-avatar" 
                />
                <div className="info-section">
                  <div className="name-row">
                    <h4>{booking.providerId?.name || "Provider"}</h4>
                    <span className="order-id">#{booking._id.slice(-6).toUpperCase()}</span>
                  </div>
                  <p className="service-name">{booking.serviceName}</p>
                  <p className="date-text">
                    {new Date(booking.bookingDate).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                  </p>
                </div>
              </div>

              <div className="card-footer">
                <span className={`status-pill ${booking.status.toLowerCase()}`}>
                  {booking.status}
                </span>

                {booking.status === "Accepted" && (
                  <div className="provider-contact-row">
                    <span className="contact-label">📞 Provider Number: </span>
                    <span className="contact-value">{booking.providerId?.contactNumber}</span>
                  </div>
                )}
                
                <div className="action-wrapper">
                  {activeTab === "Upcoming" ? (
                    booking.status !== "Cancelled" && (
                      <CancelModal bookingId={booking._id} onRefresh={fetchBookings} />
                    )
                  ) : (
                    booking.status === "Completed" && (
                      booking.isReviewed ? (
                        <div className="review-done-badge">
                          <span className="check-icon">✓</span> Review Done
                        </div>
                      ) : (
                        <RatingModal 
                          providerName={booking.providerId?.name} 
                          bookingId={booking._id}
                          providerId={booking.providerId?._id}
                          onReviewSuccess={fetchBookings}
                        />
                      )
                    )
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );

  return (
    <div className="bookings-page">
      <nav className="bookings-navbar">
        <img 
          src="https://res.cloudinary.com/drcu7ebsn/image/upload/v1770739207/smartserve_logo_pico5l.png" 
          alt="Logo" 
          className="nav-logo" 
          onClick={() => navigate("/")} 
        />
        <button className="back-btn" onClick={() => navigate(-1)}>Back</button>
      </nav>
      
      <div className="bookings-container">
        <h1 className="page-heading">My Bookings</h1>
        {apiStatus === apiStatusConstants.success ? (
          renderSuccessView()
        ) : (
          <div className="loader-container">
            <ThreeDots color="#10609D" height={50} width={50} />
          </div>
        )}
      </div>
    </div>
  );
};

export default UserBookings;