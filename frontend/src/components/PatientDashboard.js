import React, { useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import './PatientDashboard.css';

const PatientDashboard = () => {
  const [appointments] = useState([
    { doctor: 'Dr. Smith', date: '06/18/2026', time: '10:00 AM', status: 'Scheduled' },
    { doctor: 'Dr. Adams', date: '06/20/2026', time: '2:00 PM', status: 'Completed' }
  ]);

  const [prescriptions] = useState([
    { doctor: 'Dr. Smith', medication: 'Amoxicillin', dosage: '500mg', instructions: 'Take twice daily', status: 'Active', issued: '06/15/2026' },
    { doctor: 'Dr. Adams', medication: 'Metformin', dosage: '1000mg', instructions: 'With meals', status: 'Completed', issued: '06/13/2026' }
  ]);

  return (
    <DashboardLayout title="Patient Dashboard">
      <div className="card">
        <h3>My Appointments</h3>
        <table>
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a, idx) => (
              <tr key={idx}>
                <td>{a.doctor}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>{a.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>My Prescriptions</h3>
        <table>
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Medication</th>
              <th>Dosage</th>
              <th>Instructions</th>
              <th>Status</th>
              <th>Issued</th>
            </tr>
          </thead>
          <tbody>
            {prescriptions.map((p, idx) => (
              <tr key={idx}>
                <td>{p.doctor}</td>
                <td>{p.medication}</td>
                <td>{p.dosage}</td>
                <td>{p.instructions}</td>
                <td>{p.status}</td>
                <td>{p.issued}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default PatientDashboard;
