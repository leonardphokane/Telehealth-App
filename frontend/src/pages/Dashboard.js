import React from 'react';
import AppointmentList from '../components/AppointmentList';
import PrescriptionList from '../components/PrescriptionList';

function Dashboard() {
  return (
    <div>
      <h1>Patient Dashboard</h1>
      <AppointmentList />
      <PrescriptionList />
    </div>
  );
}

export default Dashboard;
