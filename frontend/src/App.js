import { Routes, Route, Navigate } from 'react-router-dom';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import Profile from './pages/Profile'; // ✅ new import
import ProtectedRoute from './components/ProtectedRoute';
import SessionExpired from './components/SessionExpired';
import Navbar from './components/Navbar';
import { useState } from 'react';
import './App.css';

// ✅ Toastify imports
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'));
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.clear();
    setLoggedIn(false);
  };

  return (
    <>
      {loggedIn && <Navbar role={role} onLogout={handleLogout} />}
      <Routes>
        {/* Auth routes */}
        <Route path="/login" element={<LoginForm onLogin={() => setLoggedIn(true)} />} />
        <Route path="/register" element={<RegisterForm />} />

        {/* Patient dashboard */}
        <Route
          path="/patient"
          element={
            <ProtectedRoute allowedRoles={['patient']}>
              <PatientDashboard />
            </ProtectedRoute>
          }
        />

        {/* Doctor dashboard */}
        <Route
          path="/doctor"
          element={
            <ProtectedRoute allowedRoles={['doctor']}>
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />

        {/* Profile route (shared by both roles) */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* Session expired */}
        <Route path="/session-expired" element={<SessionExpired />} />

        {/* Default route */}
        <Route
          path="/"
          element={
            loggedIn
              ? (role === 'doctor'
                  ? <Navigate to="/doctor" replace />
                  : <Navigate to="/patient" replace />)
              : <Navigate to="/login" replace />
          }
        />
      </Routes>

      {/* ✅ Toast container for notifications */}
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
