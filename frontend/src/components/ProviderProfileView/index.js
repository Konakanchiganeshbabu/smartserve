import React, { useState, useEffect } from 'react';
import { LuUser, LuMail, LuPhone, LuMapPin, LuShieldCheck, LuCamera, LuInfo } from "react-icons/lu";
import { IoClose } from "react-icons/io5";
import { ThreeDots } from 'react-loader-spinner';
import Cookies from "js-cookie";
import API_BASE_URL from '../../config';
import './index.css';

// API Status Constants
const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
};

const ProviderProfileView = () => {
  const [profile, setProfile] = useState(null);
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
  const [showEditModal, setShowEditModal] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setApiStatus(apiStatusConstants.inProgress);
    const token = Cookies.get("smartserve_token");
    
    try {
      const response = await fetch(`${API_BASE_URL}/providers/profile`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setProfile(data);
        setFormData(data);
        setApiStatus(apiStatusConstants.success);
      } else {
        setApiStatus(apiStatusConstants.failure);
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
      setApiStatus(apiStatusConstants.failure);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const token = Cookies.get("smartserve_token");
    try {
      const response = await fetch(`${API_BASE_URL}/providers/update-profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        alert("Profile Updated!");
        setShowEditModal(false);
        fetchProfile();
      }
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  // 1. Loading View
  const renderLoadingView = () => (
    <div className="placeholder-view">
       <ThreeDots color="#1f5fd1" height="50" width="50" />
       <p>Loading Profile...</p>
    </div>
  );

  // 2. Failure View
  const renderFailureView = () => (
    <div className="up-error-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-products-error-view.png"
        alt="failure view"
        className="up-failure-img"
      />
      <h1 className="up-failure-heading">Oops! Something Went Wrong</h1>
      <p className="up-failure-description">
        We are having some trouble fetching your profile. Please try again.
      </p>
      <button type="button" className="up-retry-btn" onClick={fetchProfile}>
        Retry
      </button>
    </div>
  );

  // 3. Success View (The main profile content)
  const renderProfileSuccessView = () => (
    <div className="pv-container">
      {/* HEADER SECTION */}
      <div className="pv-header-card">
        <div className="pv-cover"></div>
        <div className="pv-profile-main">
          <div className="pv-avatar-wrapper">
            <img 
              src={profile.profileImage || "https://media.istockphoto.com/id/1495088043/vector/user-profile-icon-avatar-or-person-icon-profile-picture-portrait-symbol-default-portrait.jpg?s=612x612&w=0&k=20&c=dhV2p1JwmloBTOaGAtaA3AW1KSnjsdMt7-U_3EZElZ0="} 
              alt={profile.name} 
            />
            <button className="pv-camera-btn"><LuCamera /></button>
          </div>
          <div className="pv-user-intro">
            <h2>{profile.name}</h2>
            <p>• Verified Professional</p>
          </div>
          <button className="pv-edit-btn" onClick={() => setShowEditModal(true)}>Edit Profile</button>
        </div>
      </div>

      <div className="pv-content-grid">
        {/* LEFT COLUMN: PERSONAL INFO */}
        <div className="pv-info-card">
          <h3 className="pv-card-title">Personal Information</h3>
          <div className="pv-info-list">
            <div className="pv-info-item">
              <LuUser className="pv-icon" />
              <div><label>Full Name</label><p>{profile.name}</p></div>
            </div>
            <div className="pv-info-item">
              <LuMail className="pv-icon" />
              <div><label>Email Address</label><p>{profile.email || "Not Provided"}</p></div>
            </div>
            <div className="pv-info-item">
              <LuPhone className="pv-icon" />
              <div><label>Phone Number</label><p>{profile.contactNumber}</p></div>
            </div>
            <div className="pv-info-item">
              <LuMapPin className="pv-icon" />
              <div><label>Service Area</label><p>{`${profile.area}, ${profile.city} ${profile.pincode || ""}`}</p></div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: PROFESSIONAL INFO */}
        <div className="pv-info-card">
          <h3 className="pv-card-title">Professional Details</h3>
          <div className="pv-info-list">
            <div className="pv-info-item">
              <LuShieldCheck className="pv-icon" />
              <div><label>Experience</label><p>{profile.experience || "0"} Years</p></div>
            </div>
            <div className="pv-info-item">
              <LuInfo className="pv-icon" />
              <div><label>About Me</label><p style={{fontSize: '12px', lineHeight: '1.4'}}>{profile.description || "No description added."}</p></div>
            </div>
          </div>
          
          <div className="pv-skills-section">
            <label>Expertise Tags</label>
            <div className="pv-tag-group">
              {profile.skills && profile.skills.length > 0 ? (
                profile.skills.map((skill, index) => (
                  <span key={index} className="pv-tag">{skill}</span>
                ))
              ) : (
                <span className="pv-tag">No skills added</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* EDIT MODAL stays here or can be rendered separately */}
      {showEditModal && renderEditModal()}
    </div>
  );

  const renderEditModal = () => (
    <div className="modal-overlay">
      <div className="logout-modal" style={{ width: '600px', textAlign: 'left' }}>
        <button className="modal-close" onClick={() => setShowEditModal(false)}>
          <IoClose />
        </button>
        <div className="modal-content">
          <h3 style={{marginBottom: '20px'}}>Edit Profile Information</h3>
          <form onSubmit={handleUpdate} className="edit-profile-form">
            <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div className="input-group">
                <label>Full Name</label>
                <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="input-group">
                <label>Email</label>
                <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
              </div>
              <div className="input-group">
                <label>Phone</label>
                <input type="text" value={formData.contactNumber} onChange={(e) => setFormData({...formData, contactNumber: e.target.value})} />
              </div>
              <div className="input-group">
                <label>Experience (Years)</label>
                <input type="text" value={formData.experience} onChange={(e) => setFormData({...formData, experience: e.target.value})} />
              </div>
              <div className="input-group">
                <label>Area</label>
                <input type="text" value={formData.area} onChange={(e) => setFormData({...formData, area: e.target.value})} />
              </div>
              <div className="input-group">
                <label>City</label>
                <input type="text" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} />
              </div>
              <div className="input-group">
                <label>Pincode</label>
                <input type="text" value={formData.pincode} onChange={(e) => setFormData({...formData, pincode: e.target.value})} />
              </div>
            </div>
            <div className="input-group" style={{marginTop: '15px'}}>
              <label>Short Description</label>
              <textarea 
                rows="3" 
                style={{width: '100%', borderRadius: '8px', border: '1px solid #e2e8f0', padding: '10px'}}
                value={formData.description} 
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
            </div>
            <div className="modal-actions" style={{marginTop: '25px'}}>
              <button type="button" className="btn-no" onClick={() => setShowEditModal(false)}>Cancel</button>
              <button type="submit" className="btn-yes" style={{background: '#1f5fd1'}}>Update Profile</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  // Main Render Logic using Switch
  const renderAllViews = () => {
    switch (apiStatus) {
      case apiStatusConstants.success:
        return renderProfileSuccessView();
      case apiStatusConstants.failure:
        return renderFailureView();
      case apiStatusConstants.inProgress:
        return renderLoadingView();
      default:
        return null;
    }
  };

  return <>{renderAllViews()}</>;
};

export default ProviderProfileView;