import { BrowserRouter, Routes, Route,} from "react-router-dom";
import SignUpForm from "./components/SignUpForm";
import LoginForm from "./components/LoginForm";
import UserHome from "./components/UserHome";
import Services from "./components/Services";
import ServiceTypes from "./components/ServiceTypes";
import ServiceProviders from "./components/ServiceProviders"
import UserBookings from "./components/UserBookings"
import UserProfile from "./components/UserProfile"
import ProtectedRoute from "./components/ProtectedRoute"; 
import ProviderDashboard from "./components/ProviderDashboard";
import NotFound from "./components/NotFound";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginForm />} />
        <Route path="/signup" element={<SignUpForm />} />
        <Route path="/" element={<ProtectedRoute allowedRole="user"> <UserHome /> </ProtectedRoute>}/>
        <Route path="/services" element={<ProtectedRoute allowedRole="user"> <Services /> </ProtectedRoute>}/>
        <Route path="/services/:serviceId" element={<ProtectedRoute allowedRole="user"> <ServiceTypes /> </ProtectedRoute>}/>
        <Route path="/services/providers/:serviceName" element={<ProtectedRoute allowedRole="user"> <ServiceProviders /> </ProtectedRoute>} />
        <Route path="/user-bookings" element={<ProtectedRoute allowedRole="user"> <UserBookings /> </ProtectedRoute>}/>
        <Route path="/user-profile" element={<ProtectedRoute allowedRole="user"> <UserProfile /> </ProtectedRoute>}/>
        <Route path="/provider-dashboard" element={<ProtectedRoute allowedRole="provider"> <ProviderDashboard /> </ProtectedRoute>}/>
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
};

export default App;
