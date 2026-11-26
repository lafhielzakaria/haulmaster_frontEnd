import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';

// Admin pages
import Dashboard from './pages/Dashboard';
import Fleet from './pages/Fleet';
import Pneu from './pages/Pneu';
import Remorque from './pages/Remorque';
import Trips from './pages/Trips';
import Analytics from './pages/Analytics';
import Users from './pages/Users';

// Driver pages
import DriverDashboard from './pages/driver/DriverDashboard';
import DriverTrips from './pages/driver/DriverTrips';
import DriverProfile from './pages/driver/DriverProfile';

const Admin  = ({ children }) => <ProtectedRoute role="admin">{children}</ProtectedRoute>;
const Driver = ({ children }) => <ProtectedRoute role="driver">{children}</ProtectedRoute>;

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"       element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Admin routes */}
        <Route path="/dashboard" element={<Admin><Dashboard /></Admin>} />
        <Route path="/fleet"     element={<Admin><Fleet /></Admin>} />
        <Route path="/pneu"      element={<Admin><Pneu /></Admin>} />
        <Route path="/remorques" element={<Admin><Remorque /></Admin>} />
        <Route path="/trips"     element={<Admin><Trips /></Admin>} />
        <Route path="/analytics" element={<Admin><Analytics /></Admin>} />
        <Route path="/users"     element={<Admin><Users /></Admin>} />

        {/* Driver routes */}
        <Route path="/driver/dashboard" element={<Driver><DriverDashboard /></Driver>} />
        <Route path="/driver/trips"     element={<Driver><DriverTrips /></Driver>} />
        <Route path="/driver/profile"   element={<Driver><DriverProfile /></Driver>} />
      </Routes>
    </BrowserRouter>
  );
}
