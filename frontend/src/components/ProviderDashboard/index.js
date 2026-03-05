import API_BASE_URL from '../../config';
import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import "./index.css";

import { servicesData } from "../../servicesData";

// Components
import ProviderActiveJob from '../ProviderActiveJob';
import ProviderStats from '../ProviderStats';
import EarningsDashboard from '../EarningsDashboard'
import BookingSchedule from '../BookingSchedule';
import ReviewsMetrics from '../ReviewsMetrics'
import ProviderProfileView from '../ProviderProfileView';

// React Icons
import { MdDashboard, MdOutlineReviews, MdOutlineLogout, MdStar } from "react-icons/md";
import { LuNotepadText } from "react-icons/lu";
import { CiWallet, CiSearch } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";
import { IoSettingsOutline } from "react-icons/io5";
import { IoIosHelpCircleOutline } from "react-icons/io"; 
import { IoMdNotificationsOutline } from "react-icons/io"; 
import { IoClose } from "react-icons/io5";

const ProviderDashboard = () => {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [isOnline, setIsOnline] = useState(true);
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);
  const [providerData, setProviderData] = useState(null);
  const [showSkillsModal, setShowSkillsModal] = useState(false);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [isSaving, setIsSaving] = useState(false);

  const navigate = useNavigate();

  // Fetch Profile Data (Earnings, Stats, etc.)
  const fetchProfile = useCallback(async () => {
    const token = Cookies.get("smartserve_token");
    if (!token) return;
    try {
      const response = await fetch(`${API_BASE_URL}/providers/profile`, {
        method: "GET",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        setProviderData(data);
        if (data.skills) setSelectedSkills(data.skills);
      }
    } catch (error) {
      console.error("Failed to fetch profile data", error);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const allSkills = servicesData.flatMap(category => category.types);

  const handleLogout = () => {
    Cookies.remove("smartserve_token");
    navigate("/login");
  };

  const toggleSkillSelection = (skillName) => {
    if (selectedSkills.includes(skillName)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skillName));
    } else {
      setSelectedSkills([...selectedSkills, skillName]);
    }
  };

  const handleSaveSkills = async () => {
    setIsSaving(true);
    const token = Cookies.get("smartserve_token");
    try {
      const response = await fetch(`${API_BASE_URL}/providers/update-skills`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ skills: selectedSkills })
      });
      if (response.ok) {
        alert("Skills updated successfully!");
        setShowSkillsModal(false);
        fetchProfile(); 
      }
    } catch (error) {
      console.error("Update failed", error);
    }
    setIsSaving(false);
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: <MdDashboard /> },
    { id: "bookings", label: "Bookings", icon: <LuNotepadText /> },
    { id: "earnings", label: "Earnings", icon: <CiWallet /> },
    { id: "reviews", label: "Reviews", icon: <MdOutlineReviews /> },
    { id: "profile", label: "Profile", icon: <CgProfile /> },
    { id: "settings", label: "Settings", icon: <IoSettingsOutline /> },
  ];

  const renderContent = () => {
    const updateSkillsTrigger = () => setShowSkillsModal(true);

    switch (activeMenu) {
      case "dashboard":
        return (
          <>
            <div className="current-active-job">
              <ProviderActiveJob onRefreshDashboard={fetchProfile} />
            </div>
            <div className="provider-stats">
              <ProviderStats 
                todayEarnings={providerData?.todayEarnings}
                completedJobs={providerData?.completedJobsCount}
                totalEarnings={providerData?.totalEarnings}
              />
            </div>
            <div>
              <EarningsDashboard onUpdateSkillsClick={updateSkillsTrigger} />
            </div>
            <div>
              <BookingSchedule viewType="today" />
            </div>
            <div>
              <ReviewsMetrics />
            </div>
          </>
        );
      case "bookings":
        return <BookingSchedule viewType="all" />;
      case "earnings":
        return (
          <>
            <div className="provider-stats">
               <ProviderStats 
                todayEarnings={providerData?.todayEarnings}
                completedJobs={providerData?.completedJobsCount}
                totalEarnings={providerData?.totalEarnings}
              />
            </div>
            <EarningsDashboard onUpdateSkillsClick={updateSkillsTrigger} />
          </>
        );
      case "reviews":
        return <ReviewsMetrics />;
      case "profile":
        return <ProviderProfileView providerData={providerData} />;
      default:
        return <div className="placeholder-view">Content for {activeMenu} coming soon...</div>;
    }
  };

  return (
    <div className="dashboard-container">
      <nav className="sidebar">
        <div className="sidebar-top-section">
          <div className="logo-container">
            <img src="https://res.cloudinary.com/drcu7ebsn/image/upload/v1770739207/smartserve_logo_pico5l.png" alt="Logo" className="provider-logo" />
          </div>
          <div className="profile-card">
            <div className="profile-main-row">
              <img src={providerData?.profileImage || "https://media.istockphoto.com/id/1495088043/vector/user-profile-icon-avatar-or-person-icon-profile-picture-portrait-symbol-default-portrait.jpg?s=612x612&w=0&k=20&c=dhV2p1JwmloBTOaGAtaA3AW1KSnjsdMt7-U_3EZElZ0="} alt="Profile" className="profile-img" />
              <p className="profile-name">{providerData?.name || "Loading..."}</p>
            </div>
            {/* UPDATED: Removed duplicate hardcoded data, added original data */}
            <div className="profile-rating-row">
                <MdStar className="star-icon" />
                <span>
                    {providerData?.rating ? providerData.rating.toFixed(1) : "0.0"} ({providerData?.reviewsCount || 0} Reviews)
                </span>
            </div>
            <div className="profile-status-row">
              <span className={`profile-dot ${isOnline ? "green" : "red"}`}></span>
              <p className="profile-status-text">{isOnline ? "Online" : "Offline"}</p>
            </div>
          </div>
          <div className="menu-list">
            {menuItems.map((each) => (
              <div key={each.id} className={`menu-item ${activeMenu === each.id ? "active" : ""}`} onClick={() => setActiveMenu(each.id)}>
                <span className="menu-icon">{each.icon}</span>
                {each.label}
              </div>
            ))}
          </div>
        </div>
        <div className="sidebar-bottom">
          <div className="logo-underline"></div>
          <div className="menu-item bottom-item">
            <span className="menu-icon"><IoIosHelpCircleOutline /></span>
            Help Center
          </div>
          <div className="menu-item bottom-item logout" onClick={() => setShowLogoutPopup(true)}>
            <span className="menu-icon"><MdOutlineLogout /></span>Logout
          </div>
        </div>
      </nav>

      <main className="content-wrapper">
        <nav className="provider-nav">
          <div className="dashboard-welcome">
            <h1 className="nav-title">{activeMenu.charAt(0).toUpperCase() + activeMenu.slice(1)}</h1>
            <p className="nav-subtitle">Welcome back, {providerData?.name || "..."}</p>
          </div>
          <div className="nav-right">
            <div className="search-box">
              <CiSearch className="search-icon" />
              <input type="text" placeholder="Search..." />
            </div>

            <div className={`status-toggle ${isOnline ? "online" : "offline"}`} onClick={() => setIsOnline(!isOnline)}>
              <span className="status-dot"></span>
              <span className="status-text">{isOnline ? "Online" : "Offline"}</span>
              <div className="toggle-switch"><div className="toggle-circle"></div></div>
            </div>

            <div className="notification">
              <IoMdNotificationsOutline className="bell-icon" />
              <span className="badge">3</span>
            </div>
          </div>
        </nav>
        <div className="scrollable-content">
          {renderContent()}
        </div>
      </main>

      {/* Skills Modal */}
      {showSkillsModal && (
        <div className="modal-overlay">
          <div className="logout-modal" style={{ width: '500px' }}>
            <button className="modal-close" onClick={() => setShowSkillsModal(false)}><IoClose /></button>
            <div className="modal-content">
              <h3>Update Your Skills</h3>
              <div className="skills-grid-container">
                {allSkills.map(skill => (
                  <div key={skill.id} onClick={() => toggleSkillSelection(skill.name)} className={`skill-chip ${selectedSkills.includes(skill.name) ? 'selected' : ''}`}>
                    <img src={skill.icon} alt="" />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
              <div className="modal-actions">
                <button className="btn-no" onClick={() => setShowSkillsModal(false)}>Cancel</button>
                <button className="btn-yes" onClick={handleSaveSkills} disabled={isSaving}>{isSaving ? "Saving..." : "Save Skills"}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Logout Popup */}
      {showLogoutPopup && (
        <div className="modal-overlay">
          <div className="logout-modal">
            <div className="modal-content">
              <h3>Logout</h3>
              <p>Are you sure?</p>
              <div className="modal-actions">
                <button className="btn-no" onClick={() => setShowLogoutPopup(false)}>No</button>
                <button className="btn-yes" onClick={handleLogout}>Yes</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProviderDashboard;