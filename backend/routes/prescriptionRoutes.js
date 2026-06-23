const express = require("express");
const router = express.Router();
const { getMyPrescriptions } = require("../controllers/prescriptionController");
const Prescription = require("../models/Prescription");

// 1. Temporary seed route to insert mock data without MongoDB Compass
router.get("/seed", async (req, res) => {
  try {
    // Clear any existing old/broken documents first
    await Prescription.deleteMany({});

    // Create fresh test documents matching your exact schema
    await Prescription.create([
      {
        doctorName: "Dr. Sharma",
        date: "2026-06-20",
        diagnosis: "Viral Fever & Fatigue",
        medicines: ["Paracetamol 500mg (TID)", "Vitamin C 500mg (OD)", "Cough Syrup 10ml (BD)"]
      },
      {
        doctorName: "Dr. Mehta",
        date: "2026-06-15",
        diagnosis: "Acute Muscle Strain",
        medicines: ["Ibuprofen 400mg (Post Meals)", "Pain Relief Gel (Topical)"]
      }
    ]);

    res.status(201).json({ message: "Database seeded with prescriptions successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. Your main fetch route
router.get("/", getMyPrescriptions);

module.exports = router;