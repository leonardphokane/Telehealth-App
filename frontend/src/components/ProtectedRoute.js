import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  // ✅ If no token, redirect to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // ✅ If allowedRoles is provided, check role
  if (allowedRoles && !allowedRoles.includes(role)) {
    // Redirect to a safe page if role not authorized
    return <Navigate to="/session-expired" replace />;
  }

  // ✅ Otherwise, render the protected component
  return children;
};

export default ProtectedRoute;
