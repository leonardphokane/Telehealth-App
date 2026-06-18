import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardLayout from '../layouts/DashboardLayout';
import './PatientDashboard.css';

// ✅ Toastify import
import { toast } from 'react-toastify';

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    doctor: '',
    date: '',
    time: ''
  });

  useEffect(() => {
    const token = localStorage.getItem('token');

    const fetchData = async () => {
      try {
        const apptRes = await axios.get('http://localhost:5000/api/appointments', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAppointments(apptRes.data);

        const presRes = await axios.get('http://localhost:5000/api/prescriptions', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setPrescriptions(presRes.data);
      } catch (err) {
        console.error('Error fetching data:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      const res = await axios.post(
        'http://localhost:5000/api/appointments',
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAppointments([...appointments, res.data]); // append new appointment
      setForm({ doctor: '', date: '', time: '' });
      toast.success('Appointment booked successfully!');
    } catch (err) {
      toast.error('Error booking appointment');
      console.error('Error booking appointment:', err.message);
    }
  };

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <DashboardLayout title="Patient Dashboard">
      <div className="card" id="appointments">
        <h3>Book Appointment</h3>
        <form onSubmit={handleBookAppointment}>
          <input
            name="doctor"
            placeholder="Doctor Name"
            value={form.doctor}
            onChange={handleChange}
            required
          />
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />
          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            required
          />
          <button type="submit">Book Appointment</button>
        </form>
      </div>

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
            {appointments.map((a) => (
              <tr key={a._id}>
                <td>{a.doctor}</td>
                <td>{new Date(a.date).toLocaleDateString()}</td>
                <td>{a.time}</td>
                <td>
                  <span className={`status-badge status-${a.status.toLowerCase()}`}>
                    {a.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card" id="prescriptions">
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
            {prescriptions.map((p) => (
              <tr key={p._id}>
                <td>{p.doctor}</td>
                <td>{p.medication}</td>
                <td>{p.dosage}</td>
                <td>{p.instructions}</td>
                <td>
                  <span className={`status-badge status-${p.status.toLowerCase()}`}>
                    {p.status}
                  </span>
                </td>
                <td>{new Date(p.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default PatientDashboard;
