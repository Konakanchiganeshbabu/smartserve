import API_BASE_URL from '../../config';
import React, { useState, useEffect, useCallback } from 'react';
import Cookies from 'js-cookie';
import { 
  LuCircleCheck, LuCircleX, LuPhoneCall, LuMapPin, 
  LuChevronLeft, LuChevronRight, LuCircleCheckBig, LuRefreshCcw 
} from "react-icons/lu";
import { IoClose } from "react-icons/io5";
import './index.css';

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
};

const BookingSchedule = ({ viewType }) => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
  const [bookingsData, setBookingsData] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, currentPage: 1, totalPages: 1 });
  
  // Modal State
  const [showDoneModal, setShowDoneModal] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const [paidAmount, setPaidAmount] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchBookings = useCallback(async (page = 1) => {
    setApiStatus(apiStatusConstants.inProgress);
    const token = Cookies.get("smartserve_token");
    const url = `${API_BASE_URL}/provider/bookings?viewType=${viewType}&page=${page}&limit=6`;

    try {
      const response = await fetch(url, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setBookingsData(data.bookings || []);
        setPagination({
          total: data.total || 0,
          currentPage: data.currentPage || 1,
          totalPages: data.totalPages || 1
        });
        setApiStatus(apiStatusConstants.success);
      } else {
        setApiStatus(apiStatusConstants.failure);
      }
    } catch {
      setApiStatus(apiStatusConstants.failure);
    }
  }, [viewType]);

  useEffect(() => {
    fetchBookings(1);
  }, [fetchBookings]);

  const updateStatus = async (id, newStatus) => {
    const token = Cookies.get("smartserve_token");
    try {
      const response = await fetch(`${API_BASE_URL}/bookings/status/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      if (response.ok) {
        fetchBookings(pagination.currentPage);
      }
    } catch (error) {
      console.error("Update failed", error);
    }
  };

  const handleMarkAsDone = async () => {
    if (!paidAmount || isNaN(paidAmount)) return alert("Please enter a valid amount");
    
    setIsSubmitting(true);
    const token = Cookies.get("smartserve_token");
    try {
      const response = await fetch(`${API_BASE_URL}/bookings/complete/${selectedBookingId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ paidAmount: Number(paidAmount) })
      });
      if (response.ok) {
        setShowDoneModal(false);
        setPaidAmount("");
        fetchBookings(pagination.currentPage);
        window.location.reload(); 
      }
    } catch (error) {
      console.error("Completion failed", error);
    }
    setIsSubmitting(false);
  };

  const renderEmptyState = (text, showRetry = false) => (
    <div className="bs-no-requests-container">
      <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu0LlxZLw8-URDEODFlt_ywuHQJCLn-v93XQ&s" 
        alt="Empty" 
        className="bs-no-requests-img" 
      />
      <h4 className="bs-no-requests-text">{text}</h4>
      {showRetry && (
        <button className="bs-retry-btn" onClick={() => fetchBookings(1)}>
          <LuRefreshCcw /> Retry
        </button>
      )}
    </div>
  );

  const renderPaginationUI = () => {
    const { currentPage, totalPages, total } = pagination;
    const startRange = (currentPage - 1) * 6 + 1;
    const endRange = Math.min(currentPage * 6, total);
    if (viewType !== "all" || totalPages <= 1) return null;
    return (
      <div className="pagination-container">
        <p className="pagination-text">{startRange} to {endRange} of {total}</p>
        <div className="pagination-controls">
          <button disabled={currentPage === 1} onClick={() => fetchBookings(currentPage - 1)} className="pag-btn"><LuChevronLeft /></button>
          {[...Array(totalPages)].map((_, i) => (
            <button key={i+1} className={`pag-num ${currentPage === i + 1 ? 'active' : ''}`} onClick={() => fetchBookings(i + 1)}>{i + 1}</button>
          ))}
          <button disabled={currentPage === totalPages} onClick={() => fetchBookings(currentPage + 1)} className="pag-btn"><LuChevronRight /></button>
        </div>
      </div>
    );
  };

  const renderSuccessView = () => {
    const newRequests = bookingsData.filter(b => b.status === "Pending");
    const activeSchedule = bookingsData.filter(b => b.status !== "Pending");

    return (
      <div className="bs-layout">
        {/* LEFT COLUMN: REQUESTS */}
        <div className="ls-bs-card">
          <div className="bs-header">
            <h3 className="bs-title">New Booking Requests</h3>
            <span className="bs-count">{newRequests.length} pending</span>
          </div>
          
          <div className="bs-list">
            {newRequests.length > 0 ? (
              newRequests.map(req => (
                <div key={req._id} className="bs-item">
                  <div className="bs-item-top">
                    <div className="bs-user-info">
                      <div className="bs-avatar-placeholder">{req.userId?.name?.[0]}</div>
                      <div>
                        <h4 className="bs-name">{req.userId?.name}</h4>
                        <p className="bs-task">{req.serviceName}</p>
                      </div>
                    </div>
                    <span className={`bs-tag ${req.urgency?.toLowerCase()}`}>{req.urgency}</span>
                  </div>
                  <div className="bs-details">
                    <span><LuMapPin /> {req.description}</span>
                  </div>
                  <div className="bs-actions">
                    <button className="bs-btn-accept" onClick={() => updateStatus(req._id, "Accepted")}>
                      <LuCircleCheck /> Accept
                    </button>
                    <button className="bs-btn-decline" onClick={() => updateStatus(req._id, "Declined")}>
                      <LuCircleX /> Decline
                    </button>
                  </div>
                </div>
              ))
            ) : (
              renderEmptyState("No new requests at the moment...", true)
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: SCHEDULE/HISTORY */}
        <div className="rs-bs-card">
          <div className="bs-header">
            <h3 className="bs-title">{viewType === "today" ? "Today's Schedule" : "Booking History"}</h3>
            <span className="bs-date">{new Date().toLocaleDateString()}</span>
          </div>
          <div className="bs-list">
            {activeSchedule.length > 0 ? (
              activeSchedule.map(item => (
                <div key={item._id} className="history-card">
                   <div className="history-header">
                      <div className="history-main">
                        <h4 className="history-service">{item.serviceName}</h4>
                        <p className="history-client">{item.userId?.name}</p>
                      </div>
                      <span className={`history-status-tag ${item.status.toLowerCase()}`}>
                        {item.status}
                      </span>
                   </div>
                   
                   <div className="history-footer">
                      <div className="history-contact">
                         <LuPhoneCall className="icon-blue" />
                         <span>{item.userId?.contactNumber}</span>
                      </div>
                      
                      {item.status === "Accepted" && (
                        <button 
                          className="btn-mark-done" 
                          onClick={() => {
                            setSelectedBookingId(item._id);
                            setShowDoneModal(true);
                          }}
                        >
                          <LuCircleCheckBig /> Mark As Done
                        </button>
                      )}

                      {item.status === "Completed" && (
                        <span className="completed-amount">Received: ₹{item.amount || 0}</span>
                      )}
                   </div>
                </div>
              ))
            ) : (
              renderEmptyState(
                viewType === "today" 
                ? "Your schedule is clear for today!" 
                : "No booking history recorded yet."
              )
            )}
          </div>
          {renderPaginationUI()}
        </div>

        {/* DONE MODAL */}
        {showDoneModal && (
          <div className="modal-overlay">
            <div className="logout-modal" style={{width: '400px'}}>
              <button className="modal-close" onClick={() => setShowDoneModal(false)}><IoClose /></button>
              <div className="modal-content">
                <div className="done-icon-wrapper"><LuCircleCheckBig /></div>
                <h3>Job Completion</h3>
                <p>How much did the user pay for this service?</p>
                <div className="amount-input-container">
                  <span className="currency-prefix">₹</span>
                  <input 
                    type="number" 
                    placeholder="Enter amount" 
                    className="amount-field"
                    value={paidAmount}
                    onChange={(e) => setPaidAmount(e.target.value)}
                    autoFocus
                  />
                </div>
                <div className="modal-actions">
                  <button className="btn-no" onClick={() => setShowDoneModal(false)}>Cancel</button>
                  <button className="btn-yes" onClick={handleMarkAsDone} disabled={isSubmitting}>
                    {isSubmitting ? "Processing..." : "Submit & Complete"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderLoadingView = () => <div className="loader-container"><div className="loader">Loading...</div></div>;
  
  const renderFailureView = () => (
    <div className="bs-failure-container">
      <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu0LlxZLw8-URDEODFlt_ywuHQJCLn-v93XQ&s" 
        alt="Failure" 
        className="bs-failure-img" 
      />
      <h2 className="bs-failure-heading">Something Went Wrong</h2>
      <p className="bs-failure-text">We're having trouble loading your schedule. Please try again.</p>
      <button className="bs-retry-btn" onClick={() => fetchBookings(1)}>
        <LuRefreshCcw /> Try Again
      </button>
    </div>
  );

  switch (apiStatus) {
    case apiStatusConstants.inProgress: return renderLoadingView();
    case apiStatusConstants.success: return renderSuccessView();
    case apiStatusConstants.failure: return renderFailureView();
    default: return null;
  }
};

export default BookingSchedule;