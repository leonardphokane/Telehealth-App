const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,   // ✅ prevents duplicate usernames
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['patient', 'doctor'],  // ✅ restricts to valid roles
    default: 'patient'
  }
}, { timestamps: true }); // ✅ adds createdAt & updatedAt automatically

module.exports = mongoose.model('User', UserSchema);
