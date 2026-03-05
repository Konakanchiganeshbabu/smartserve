import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";

const ProtectedRoute = ({ children, allowedRole }) => {
  const token = Cookies.get("smartserve_token");

  // If no token → login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  try {
    const decoded = jwtDecode(token);
    const userRole = decoded.role;

    // If role matches allow access
    if (userRole === allowedRole) {
      return children;
    }

    // If provider trying to access user page
    if (userRole === "provider") {
      return <Navigate to="/provider-dashboard" replace />;
    }

    // If user trying to access provider page
    if (userRole === "user") {
      return <Navigate to="/" replace />;
    }

    // Default fallback
    return <Navigate to="/login" replace />;
  } catch (error) {
    return <Navigate to="/login" replace />;
  }
};

export default ProtectedRoute;