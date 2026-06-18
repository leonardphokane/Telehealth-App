import React from 'react';
import { useNavigate } from 'react-router-dom';

const SessionExpired = () => {
  const navigate = useNavigate();

  const handleLoginRedirect = () => {
    navigate('/login');
  };

  return (
    <div className="session-expired-container">
      <div className="session-expired-card">
        <h2 className="session-expired-title">⚠️ Session Expired</h2>
        <p className="session-expired-message">
          Your session has expired due to inactivity or authorization issues.
          Please log in again to continue.
        </p>
        <button
          className="session-expired-button"
          onClick={handleLoginRedirect}
        >
          Go to Login
        </button>
      </div>
    </div>
  );
};

export default SessionExpired;
