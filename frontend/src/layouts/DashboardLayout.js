import React from 'react';
import Sidebar from '../components/Sidebar';
import './DashboardLayout.css';

const DashboardLayout = ({ title, children }) => {
  const role = localStorage.getItem('role'); // ✅ detect role from localStorage

  return (
    <div className="dashboard-layout">
      {/* Sidebar on the left */}
      <Sidebar role={role} />

      {/* Main dashboard content */}
      <div className="dashboard-container">
        <h2 className="dashboard-title">{title}</h2>
        <div className="dashboard-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
