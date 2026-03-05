import React, { useState, useEffect } from 'react';
import Cookies from "js-cookie";
import NavbarDesktop from '../NavbarDesktop';
import UserBottomNav from '../UserBottomNav';
import API_BASE_URL from '../../config';
import './index.css';

const Home = () => {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const fetchUserProfile = async () => {
      const token = Cookies.get("smartserve_token");
      if (!token) return;
      try {
        const response = await fetch(`${API_BASE_URL}/users/profile`, {
          headers: { "Authorization": `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setUserName(data.name);
        }
      } catch (error) {
        console.error("Error fetching user profile:", error);
      }
    };
    fetchUserProfile();
  }, []);

  const userInitial = userName ? userName.charAt(0).toUpperCase() : "U";

  return (
    <div className="home-container">
      {/* Laptop View Section */}
      <div className="home-desktop">
        <NavbarDesktop />
        <header 
          className="hero-section" 
          style={{ backgroundImage: `url('https://res.cloudinary.com/drcu7ebsn/image/upload/v1770740490/homepage_bg_xe4rku.png')` }}
        >
          <div className="hero-content">
            <div className="hero-text-side">
              <h1 className="hero-heading">The simple way to <br /> find workers</h1>
              <p className="hero-subtext">
                Search, find, and hire professionals in your area for any home or business service.
              </p>
              <div className="app-buttons">
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5d/Available_on_the_App_Store_%28black%29.png" alt="app store" className="app-btn" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Google_Play_Store_badge_EN.svg/960px-Google_Play_Store_badge_EN.svg.png" alt="google play" className="app-btn" />
              </div>
            </div>
            <div className="hero-image-side">
              <img 
                src="https://res.cloudinary.com/drcu7ebsn/image/upload/v1770739003/homepage_image_tysxbi.png" 
                alt="Working together" 
                className="hero-illustration"
              />
            </div>
          </div>
        </header>
      </div>

      {/* Mobile View Section */}
      <div className="home-mobile">
        <div className="mobile-header">
          <img 
            src="https://res.cloudinary.com/drcu7ebsn/image/upload/v1770739207/smartserve_logo_pico5l.png" 
            alt="logo" 
            className="mobile-logo" 
          />
          <div className="user-avatar-circle">
            {userInitial}
          </div>
        </div>

        <div className="mobile-hero" style={{ backgroundImage: `url('https://res.cloudinary.com/drcu7ebsn/image/upload/v1770740490/homepage_bg_xe4rku.png')` }}>
          <div className="mobile-hero-content">
            <h1 className="mobile-heading">The simple way to <br /> find workers</h1>
            <p className="mobile-subtext">
              Search, find, and hire professionals in your area.
            </p>
            <img 
              src="https://res.cloudinary.com/drcu7ebsn/image/upload/v1770739003/homepage_image_tysxbi.png" 
              alt="workers" 
              className="mobile-hero-img"
            />
          </div>
        </div>
        <UserBottomNav />
      </div>
    </div>
  );
};

export default Home;