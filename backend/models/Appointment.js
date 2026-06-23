const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  doctorName: String,
  date: String,
  slot: String,
  userId: String,
});

module.exports = mongoose.model("Appointment", appointmentSchema);