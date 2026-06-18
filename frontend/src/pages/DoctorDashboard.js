import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DashboardLayout from '../layouts/DashboardLayout';
import './DoctorDashboard.css';

// ✅ Toastify import
import { toast } from 'react-toastify';

const DoctorDashboard = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [form, setForm] = useState({
    patientId: '',
    medication: '',
    dosage: '',
    instructions: ''
  });

  const token = localStorage.getItem('token');

  // ✅ Fetch prescriptions + appointments
  useEffect(() => {
    const fetchData = async () => {
      try {
        const presRes = await axios.get('http://localhost:5000/api/prescriptions', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setPrescriptions(presRes.data);

        const apptRes = await axios.get('http://localhost:5000/api/appointments', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAppointments(apptRes.data);
      } catch (err) {
        console.error('Error fetching data:', err.message);
      }
    };
    fetchData();
  }, [token]);

  // ✅ Handle prescription form
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleIssuePrescription = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        'http://localhost:5000/api/prescriptions',
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPrescriptions([...prescriptions, res.data]);
      setForm({ patientId: '', medication: '', dosage: '', instructions: '' });
      toast.success('Prescription issued successfully!');
    } catch (err) {
      toast.error('Error issuing prescription');
      console.error('Error issuing prescription:', err.message);
    }
  };

  // ✅ Update appointment status
  const handleUpdateAppointment = async (id, status) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/appointments/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAppointments(
        appointments.map((a) => (a._id === id ? res.data : a))
      );
      toast.info(`Appointment marked as ${status}`);
    } catch (err) {
      toast.error('Error updating appointment');
      console.error('Error updating appointment:', err.message);
    }
  };

  return (
    <DashboardLayout title="Doctor Dashboard">
      {/* Prescription Form */}
      <div className="card">
        <h3>Prescription Form</h3>
        <form onSubmit={handleIssuePrescription}>
          <input
            name="patientId"
            placeholder="Patient ID"
            value={form.patientId}
            onChange={handleChange}
            required
          />
          <input
            name="medication"
            placeholder="Medication"
            value={form.medication}
            onChange={handleChange}
            required
          />
          <input
            name="dosage"
            placeholder="Dosage"
            value={form.dosage}
            onChange={handleChange}
            required
          />
          <textarea
            name="instructions"
            placeholder="Instructions"
            value={form.instructions}
            onChange={handleChange}
            required
          />
          <button type="submit">Issue Prescription</button>
        </form>
      </div>

      {/* Issued Prescriptions */}
      <div className="card">
        <h3>Issued Prescriptions</h3>
        <table>
          <thead>
            <tr>
              <th>Patient ID</th>
              <th>Medication</th>
              <th>Dosage</th>
              <th>Instructions</th>
              <th>Status</th>
              <th>Date Issued</th>
            </tr>
          </thead>
          <tbody>
            {prescriptions.map((p) => (
              <tr key={p._id}>
                <td>{p.patientId}</td>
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

      {/* Appointment Management */}
      <div className="card">
        <h3>Appointments</h3>
        <table>
          <thead>
            <tr>
              <th>Patient ID</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a._id}>
                <td>{a.patientId}</td>
                <td>{a.doctor}</td>
                <td>{new Date(a.date).toLocaleDateString()}</td>
                <td>{a.time}</td>
                <td>
                  <span className={`status-badge status-${a.status.toLowerCase()}`}>
                    {a.status}
                  </span>
                </td>
                <td>
                  <button
                    onClick={() => handleUpdateAppointment(a._id, 'Completed')}
                  >
                    Mark Completed
                  </button>
                  <button
                    onClick={() => handleUpdateAppointment(a._id, 'Cancelled')}
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default DoctorDashboard;
