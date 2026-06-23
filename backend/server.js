// const appointmentRoutes = require(
//   "./routes/appointmentRoutes"
// );
// const express = require("express");
// const cors = require("cors");
// const mongoose = require("mongoose");
// const app = express();
// app.use(cors());
// app.use(express.json());
// const User = require("./models/User");
// require("dotenv").config();
// const authRoutes = require("./routes/authRoutes");

// const connectDB = require("./config/db");
// const Appointment = require("./models/Appointment");

// connectDB();

// const prescriptionRoutes = require("./routes/prescriptionRoutes");

// app.post("/api/auth/register", (req, res) => {
//   console.log(req.body);
//   res.json(req.body);
// });


// // BOOK APPOINTMENT API
// app.post("/api/appointment/book", async (req, res) => {
//   try {
//     const appointment = await Appointment.create(req.body);
//     res.status(201).json({
//       message: "Appointment booked successfully",
//       appointment,
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });
// app.post("/api/auth/login", (req, res) => {
//   console.log(req.body);
//   res.json(req.body);
// });
// app.use("/api/auth", authRoutes);
// app.use("/api/prescriptions", prescriptionRoutes);

// app.get("/", (req, res) => {
//   res.send("Online Consultation Backend Running");
// });

// app.post("/api/appointments/book", (req, res) => {
//   console.log("BOOKING DATA:", req.body);

//   res.json({
//     message: "Appointment booked successfully",
//   });
// });
// app.use(
//   "/api/appointments",
//   appointmentRoutes
// );

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
const appointmentRoutes = require(
  "./routes/appointmentRoutes"
);
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const app = express();

app.use(cors());
app.use(express.json());

const User = require("./models/User");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");

const connectDB = require("./config/db");

connectDB();

const prescriptionRoutes = require("./routes/prescriptionRoutes");

app.use("/api/auth", authRoutes);

app.use(
  "/api/prescriptions",
  prescriptionRoutes
);

app.use(
  "/api/appointments",
  appointmentRoutes
);

app.get("/", (req, res) => {
  res.send("Online Consultation Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});