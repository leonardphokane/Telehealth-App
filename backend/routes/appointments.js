const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment'); // Mongoose model
const authMiddleware = require('../middleware/auth'); // JWT middleware

// ✅ GET appointments
// - Doctors see all appointments
// - Patients see only their own
router.get('/', authMiddleware, async (req, res) => {
  try {
    let appointments;
    if (req.user.role === 'doctor') {
      appointments = await Appointment.find();
    } else if (req.user.role === 'patient') {
      appointments = await Appointment.find({ patientId: req.user.id });
    } else {
      return res.status(403).json({ message: 'Unauthorized role' });
    }
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ POST new appointment (patient only)
router.post('/', authMiddleware, async (req, res) => {
  if (req.user.role !== 'patient') {
    return res.status(403).json({ message: 'Only patients can book appointments' });
  }

  const { doctor, date, time } = req.body;

  try {
    const appointment = new Appointment({
      patientId: req.user.id,
      doctor,
      date,
      time,
      status: 'Scheduled',
      createdAt: new Date()
    });

    const saved = await appointment.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ PUT update appointment status (doctor only)
router.put('/:id', authMiddleware, async (req, res) => {
  if (req.user.role !== 'doctor') {
    return res.status(403).json({ message: 'Only doctors can update appointments' });
  }

  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

    appointment.status = req.body.status || appointment.status;
    const updated = await appointment.save();
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
