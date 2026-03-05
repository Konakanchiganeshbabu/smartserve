import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaBriefcase, FaCalendarCheck, FaUser } from 'react-icons/fa';
import './index.css';

const UserBottomNav = () => {
  const location = useLocation();

  return (
    <nav className="bottom-nav">
      <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
        <FaHome />
        <span>Home</span>
      </Link>
      <Link to="/services" className={`nav-link ${location.pathname === '/services' ? 'active' : ''}`}>
        <FaBriefcase />
        <span>Services</span>
      </Link>
      <Link to="/user-bookings" className={`nav-link ${location.pathname === '/bookings' ? 'active' : ''}`}>
        <FaCalendarCheck />
        <span>Bookings</span>
      </Link>
      <Link to="/user-profile" className={`nav-link ${location.pathname === '/profile' ? 'active' : ''}`}>
        <FaUser />
        <span>Profile</span>
      </Link>
    </nav>
  );
};

export default UserBottomNav;