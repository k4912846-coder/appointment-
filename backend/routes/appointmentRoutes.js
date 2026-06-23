const express = require("express");
const {
  bookAppointment,
  getMyAppointments,
} = require("../controllers/appointmentController");

// const protect = require("../middleware/authMiddleware");

const router = express.Router();

// router.post("/book", protect, bookAppointment);
// router.get("/my", protect, getMyAppointments);
router.post("/book", bookAppointment);
router.get("/my", getMyAppointments);

module.exports = router;