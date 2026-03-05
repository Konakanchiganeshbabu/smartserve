import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import Cookies from "js-cookie";
import API_BASE_URL from '../../config';
import NavbarDesktop from '../NavbarDesktop';
import UserBottomNav from '../UserBottomNav';
import { servicesData, topCategories } from '../../servicesData';
import './index.css';

const Services = () => {
  const [searchInput, setSearchInput] = useState('');
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  // Fetch user data for the avatar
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
        console.error("Error fetching profile:", error);
      }
    };
    fetchUserProfile();
  }, []);

  const userInitial = userName ? userName.charAt(0).toUpperCase() : "U";

  const filteredServices = servicesData.filter(service =>
    service.name.toLowerCase().includes(searchInput.toLowerCase())
  );

  return (
    <div className="services-page-container">
      <NavbarDesktop />

      <div className="mobile-services-header">
        <img
          src="https://res.cloudinary.com/drcu7ebsn/image/upload/v1770739207/smartserve_logo_pico5l.png"
          alt="logo"
          className="mobile-logo"
        />
        <div className="user-avatar">{userInitial}</div>
      </div>

      <main className="services-main">
        <section className="services-hero">
          <h1>What service are you looking for?</h1>
          <div className="search-bar">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search for services (e.g. Plumber, Cleaning)"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
            />
            <button className="desktop-search-btn">Search</button>
          </div>
        </section>

        <section className="categories-section">
          <h2 className="section-heading">All Services</h2>

          {/* Conditional Rendering: If no results, show the "No Results" view */}
          {filteredServices.length === 0 ? (
            <div className="ss-no-results-view">
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-trendz/nxt-trendz-no-products-view.png"
                className="ss-no-results-img"
                alt="no services"
              />
              <h1 className="ss-no-results-heading">No Services Found</h1>
              <p className="ss-no-results-description">
                We couldn't find any services. Try checking your spelling or search for a different category.
              </p>
            </div>
          ) : (
            <ul className="categories-grid">
              {filteredServices.map(service => (
                <li
                  key={service.id}
                  className="service-card"
                  onClick={() => navigate(`/services/${service.id}`)}
                >
                  <img src={service.image} alt={service.name} />
                  <p>{service.name}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="top-categories-section">
          <h2 className="section-heading">Top Categories</h2>
          <ul className="top-cats-grid">
            {topCategories.map(cat => (
              <li
                key={cat.id}
                className="top-cat-item"
                onClick={() => navigate(`/services/providers/${cat.name}`)}
              >
                <div className="icon-circle">
                  <img src={cat.icon} alt={cat.name} />
                </div>
                <p>{cat.name}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <UserBottomNav />
    </div>
  );
};

export default Services;