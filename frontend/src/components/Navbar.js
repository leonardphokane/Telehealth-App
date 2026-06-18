import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ role, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">Telehealth App</div>
      <div className="navbar-links">
        {!role && (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link">Register</Link>
          </>
        )}

        {role === 'patient' && (
          <>
            <Link to="/patient" className="nav-link">Patient Dashboard</Link>
            <button className="nav-button" onClick={onLogout}>Logout</button>
          </>
        )}

        {role === 'doctor' && (
          <>
            <Link to="/doctor" className="nav-link">Doctor Dashboard</Link>
            <button className="nav-button" onClick={onLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
