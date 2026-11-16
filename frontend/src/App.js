import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Fleet from './pages/Fleet';
import Pneu from './pages/Pneu';
import Remorque from './pages/Remorque';
import Trips from './pages/Trips';
import Analytics from './pages/Analytics';
import Users from './pages/Users';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/fleet" element={<Fleet />} />
        <Route path="/pneu" element={<Pneu />} />
        <Route path="/remorques" element={<Remorque />} />
        <Route path="/trips" element={<Trips />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/users" element={<Users />} />
      </Routes>
    </BrowserRouter>
  );
}
