import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ role }) => {
  return (
    <aside className="sidebar">
      <h3 className="sidebar-title">Quick Links</h3>
      <ul className="sidebar-links">
        {role === 'patient' && (
          <>
            <li><Link to="/patient" className="sidebar-link">Dashboard</Link></li>
            <li><Link to="/patient#appointments" className="sidebar-link">Appointments</Link></li>
            <li><Link to="/patient#prescriptions" className="sidebar-link">Prescriptions</Link></li>
            <li><Link to="/profile" className="sidebar-link">Profile</Link></li>
          </>
        )}

        {role === 'doctor' && (
          <>
            <li><Link to="/doctor" className="sidebar-link">Dashboard</Link></li>
            <li><Link to="/doctor#prescriptions" className="sidebar-link">Issued Prescriptions</Link></li>
            <li><Link to="/doctor#new" className="sidebar-link">New Prescription</Link></li>
            <li><Link to="/profile" className="sidebar-link">Profile</Link></li>
          </>
        )}
      </ul>
    </aside>
  );
};

export default Sidebar;
