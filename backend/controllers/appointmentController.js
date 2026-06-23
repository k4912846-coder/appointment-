const Appointment = require("../models/Appointment");

const bookAppointment = async (req, res) => {
  try {
    const { doctorName, date, slot } = req.body;

    const appointment =
      await Appointment.create({
        doctorName,
        date,
        slot,
        userId: "demo-user",
      });

    res.status(201).json({
      message: "Appointment booked successfully",
      appointment,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const getMyAppointments = async (
  req,
  res
) => {
  try {
    const appointments =
      await Appointment.find();

    res.status(200).json(appointments);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  bookAppointment,
  getMyAppointments,
};