import React, { useEffect, useState } from 'react';
import api from '../utils/axiosConfig';

const AppointmentList = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await api.get('/appointments'); // ✅ no need for headers
        setAppointments(res.data);
      } catch (err) {
        console.error('Error fetching appointments:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  if (loading) return <p>Loading appointments...</p>;

  return (
    <div className="appointment-list">
      <h2>My Appointments</h2>
      <ul>
        {appointments.map(a => (
          <li key={a._id}>
            {new Date(a.date).toLocaleString()} with {a.doctor} — {a.status}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AppointmentList;
