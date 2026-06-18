const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
  patientId: { type: String, required: true },
  doctor: { type: String, required: true },
  medication: { type: String, required: true },
  dosage: { type: String, required: true },
  instructions: { type: String, required: true },
  status: { type: String, default: 'Active' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Prescription', prescriptionSchema);
