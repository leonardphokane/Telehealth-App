import React, { useEffect, useState } from 'react';
import api from '../utils/axiosConfig'; // ✅ global axios instance

const PrescriptionList = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrescriptions = async () => {
      try {
        const res = await api.get('/prescriptions'); // ✅ no headers needed
        setPrescriptions(res.data);
      } catch (err) {
        console.error('Error fetching prescriptions:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPrescriptions();
  }, []);

  if (loading) return <p>Loading prescriptions...</p>;

  return (
    <div className="prescription-list">
      <h2>My Prescriptions</h2>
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
          {prescriptions.map(p => (
            <tr key={p._id}>
              <td>{p.doctor}</td>
              <td>{p.medication}</td>
              <td>{p.dosage}</td>
              <td>{p.instructions}</td>
              <td>{p.status}</td>
              <td>{new Date(p.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PrescriptionList;
