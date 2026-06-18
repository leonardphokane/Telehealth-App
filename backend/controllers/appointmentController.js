const Appointment = require('../models/Appointment');

// Create new appointment
exports.createAppointment = async (req, res) => {
  try {
    const appointment = new Appointment({
      user: req.user?.id || null, // placeholder until auth is added
      doctor: req.body.doctor,
      date: req.body.date,
      time: req.body.time,
      notes: req.body.notes
    });
    await appointment.save();
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all appointments
exports.getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user?.id || null });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
