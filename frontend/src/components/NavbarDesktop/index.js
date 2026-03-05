import { Link, useLocation } from 'react-router-dom';
import { FaUserCircle } from 'react-icons/fa';
import './index.css';

const NavbarDesktop = () => {
  const location = useLocation();

  return (
    <nav className="navbar-desktop">
      <div className="nav-container">
        <Link to="/">
          <img 
            src="https://res.cloudinary.com/drcu7ebsn/image/upload/v1770739207/smartserve_logo_pico5l.png" 
            alt="SmartServe Logo" 
            className="desktop-logo" 
          />
        </Link>
        
        <div className="nav-menu">
          <Link
            to="/"
            className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}
          >
            Home
          </Link>

          <Link
            to="/services"
            className={`nav-item ${location.pathname === '/services' ? 'active' : ''}`}
          >
            Services
          </Link>

          <Link
            to="/user-bookings"
            className={`nav-item ${location.pathname === '/bookings' ? 'active' : ''}`}
          >
            Bookings
          </Link>

          <Link
            to="/user-profile"
            className={`profile-icon ${location.pathname === '/profile' ? 'active' : ''}`}
          >
            <FaUserCircle size={28} />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavbarDesktop;
