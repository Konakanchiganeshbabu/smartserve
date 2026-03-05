import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from "react-router-dom";
import { 
  IoArrowBack, IoLogOutOutline, IoCreateOutline, 
  IoCallOutline, IoMailOutline, IoLocationOutline, 
  IoCalendarOutline, IoChevronForwardOutline,
  IoHelpCircleOutline, IoCloseOutline, IoPersonOutline,
  IoMapOutline, IoPinOutline
} from "react-icons/io5";
import { ThreeDots } from 'react-loader-spinner';
import Popup from "reactjs-popup";
import Cookies from "js-cookie";
import API_BASE_URL from '../../config';
import './index.css';

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
};

const UserProfile = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
  const [editFormData, setEditFormData] = useState({
    name: "", email: "", contactNumber: "", city: "", area: "", pincode: ""
  });

  const token = Cookies.get("smartserve_token");

  const fetchUserProfile = useCallback(async () => {
    setApiStatus(apiStatusConstants.inProgress);
    try {
      const response = await fetch(`${API_BASE_URL}/users/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setUserData(data);
        setEditFormData({
          name: data.name || "",
          email: data.email || "",
          contactNumber: data.contactNumber || "",
          city: data.city || "",
          area: data.area || "",
          pincode: data.pincode || ""
        });
        setApiStatus(apiStatusConstants.success);
      } else {
        setApiStatus(apiStatusConstants.failure);
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure);
    }
  }, [token]);

  useEffect(() => {
    fetchUserProfile();
  }, [fetchUserProfile]);

  const handleUpdateProfile = async (e, close) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE_URL}/users/update-profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(editFormData)
      });
      const data = await response.json();
      if (response.ok) {
        alert(data.message); // Displays "Profile updated successfully"
        fetchUserProfile(); // Re-renders by fetching updated data
        close();
      }
    } catch (error) {
      alert("Update failed");
    }
  };

  const handleConfirmLogout = () => {
    Cookies.remove("smartserve_token");
    navigate("/login");
  };

  const renderLoadingView = () => (
    <div className="placeholder-view">
       <ThreeDots color="#10609d" height="50" width="50" />
       <p>Fetching your profile...</p>
    </div>
  );

  const renderFailureView = () => (
    <div className="up-error-view-container">
      <img src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-products-error-view.png" alt="failure view" className="up-failure-img" />
      <h1 className="up-failure-heading">Oops! Something Went Wrong</h1>
      <button type="button" className="up-retry-btn" onClick={fetchUserProfile}>Retry</button>
    </div>
  );

  const renderProfileSuccessView = () => (
    <div className="up-container">
      <div className="up-header">
        <img src="https://images.unsplash.com/photo-1503264116251-35a269479413" alt="Cover" className="up-cover-img" />
        <div className="up-overlay"></div>
        <button className="up-back-btn" onClick={() => navigate(-1)}><IoArrowBack /></button>
      </div>

      <div className="up-content-wrapper">
        <div className="up-main-card">
          <div className="up-avatar-wrapper">
            <img src={userData.profileImage || "https://media.istockphoto.com/id/1495088043/vector/user-profile-icon-avatar-or-person-icon-profile-picture-portrait-symbol-default-portrait.jpg?s=612x612&w=0&k=20&c=dhV2p1JwmloBTOaGAtaA3AW1KSnjsdMt7-U_3EZElZ0="} alt="Profile" className="up-avatar" />
          </div>
          <div className="up-user-intro">
            <h2 className="up-name">{userData.name}</h2>
            <p className="up-member-date"><IoCalendarOutline /> Member since {new Date(userData.createdAt).getFullYear()}</p>
          </div>
          <hr className="up-divider" />
          <div className="up-info-grid">
            <div className="up-info-item">
              <div className="up-icon-box"><IoCallOutline /></div>
              <div className="up-info-text"><label>Phone</label><p>{userData.contactNumber}</p></div>
            </div>
            <div className="up-info-item">
              <div className="up-icon-box"><IoMailOutline /></div>
              <div className="up-info-text"><label>Email</label><p>{userData.email || "Not provided"}</p></div>
            </div>
            <div className="up-info-item">
              <div className="up-icon-box"><IoLocationOutline /></div>
              <div className="up-info-text"><label>Location</label><p>{userData.city ? `${userData.area}, ${userData.city}` : "Set your location"}</p></div>
            </div>
          </div>
        </div>

        <div className="up-menu-card">
          <Popup
            modal
            trigger={
              <div className="up-menu-item">
                <div className="up-menu-left">
                  <IoCreateOutline className="up-menu-icon" />
                  <span className="up-menu-label">Edit Profile</span>
                </div>
                <IoChevronForwardOutline className="up-chevron" />
              </div>
            }
          >
            {close => (
              <div className="prof-modal-overlay">
                <div className="prof-edit-card">
                  <button className="prof-close-x" onClick={close}><IoCloseOutline /></button>
                  <div className="prof-modal-header">
                    <h3>Update Profile</h3>
                    <p>Change your personal information below</p>
                  </div>
                  
                  <form className="prof-edit-form" onSubmit={(e) => handleUpdateProfile(e, close)}>
                    <div className="prof-form-grid">
                      <div className="prof-input-group">
                        <label><IoPersonOutline /> Full Name</label>
                        <input type="text" value={editFormData.name} onChange={e => setEditFormData({...editFormData, name: e.target.value})} placeholder="Enter name" required />
                      </div>
                      <div className="prof-input-group">
                        <label><IoMailOutline /> Email Address</label>
                        <input type="email" value={editFormData.email} onChange={e => setEditFormData({...editFormData, email: e.target.value})} placeholder="Enter email" required />
                      </div>
                      <div className="prof-input-group">
                        <label><IoLocationOutline /> City</label>
                        <input type="text" value={editFormData.city} onChange={e => setEditFormData({...editFormData, city: e.target.value})} placeholder="City name" />
                      </div>
                      <div className="prof-input-group">
                        <label><IoMapOutline /> Area</label>
                        <input type="text" value={editFormData.area} onChange={e => setEditFormData({...editFormData, area: e.target.value})} placeholder="Area name" />
                      </div>
                      <div className="prof-input-group full-width">
                        <label><IoPinOutline /> Pincode</label>
                        <input type="text" value={editFormData.pincode} onChange={e => setEditFormData({...editFormData, pincode: e.target.value})} placeholder="Postal code" />
                      </div>
                    </div>
                    
                    <div className="prof-form-actions">
                      <button type="button" className="prof-btn-cancel" onClick={close}>Cancel</button>
                      <button type="submit" className="prof-btn-save">Save Changes</button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </Popup>

          <div className="up-menu-item" onClick={() => navigate("/user-bookings")}>
            <div className="up-menu-left"><IoCalendarOutline className="up-menu-icon" /><span className="up-menu-label">My Bookings</span></div>
            <IoChevronForwardOutline className="up-chevron" />
          </div>

          <div className="up-menu-item">
            <div className="up-menu-left"><IoHelpCircleOutline className="up-menu-icon" /><span className="up-menu-label">Help & Support</span></div>
            <IoChevronForwardOutline className="up-chevron" />
          </div>
          
          <Popup
            modal
            trigger={
              <div className="up-menu-item logout">
                <div className="up-menu-left"><IoLogOutOutline className="up-logout-icon" /><span className="up-menu-label">Logout</span></div>
              </div>
            }
          >
            {close => (
              <div className="popup-overlay-container">
                <div className="popup-card">
                  <button className="popup-close-btn" onClick={close}><IoCloseOutline /></button>
                  <div className="popup-body">
                    <h3 className="popup-title">Are you sure?</h3>
                    <p className="popup-desc">Do you really want to logout?</p>
                    <div className="popup-actions">
                      <button className="btn-no" onClick={close}>No, Stay</button>
                      <button className="btn-yes" onClick={handleConfirmLogout}>Yes, Logout</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Popup>
        </div>
      </div>
    </div>
  );

  const renderAllViews = () => {
    switch (apiStatus) {
      case apiStatusConstants.success: return renderProfileSuccessView();
      case apiStatusConstants.failure: return renderFailureView();
      case apiStatusConstants.inProgress: return renderLoadingView();
      default: return null;
    }
  };

  return <>{renderAllViews()}</>;
};

export default UserProfile;