import React from 'react';

const LogoutButton = ({ onLogout }) => {
  const handleLogout = () => {
    // ✅ Clear authentication data
    localStorage.removeItem('token');
    localStorage.removeItem('role');

    // ✅ Trigger App.js state update
    onLogout();
  };

  return (
    <button onClick={handleLogout} className="logout-btn">
      Logout
    </button>
  );
};

export default LogoutButton;
