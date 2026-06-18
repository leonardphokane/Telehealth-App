const express = require('express');
const router = express.Router();
const Prescription = require('../models/Prescription'); // Mongoose model
const authMiddleware = require('../middleware/auth');   // JWT middleware

// ✅ GET prescriptions
// - Doctors see all prescriptions
// - Patients see only their own
router.get('/', authMiddleware, async (req, res) => {
  try {
    let prescriptions;
    if (req.user.role === 'doctor') {
      prescriptions = await Prescription.find();
    } else if (req.user.role === 'patient') {
      prescriptions = await Prescription.find({ patientId: req.user.id });
    } else {
      return res.status(403).json({ message: 'Unauthorized role' });
    }
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ POST new prescription (doctor only)
router.post('/', authMiddleware, async (req, res) => {
  if (req.user.role !== 'doctor') {
    return res.status(403).json({ message: 'Only doctors can issue prescriptions' });
  }

  const { patientId, medication, dosage, instructions } = req.body;

  try {
    const prescription = new Prescription({
      patientId,
      doctor: req.user.username, // doctor issuing
      medication,
      dosage,
      instructions,
      status: 'Active',
      createdAt: new Date()
    });

    const saved = await prescription.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
