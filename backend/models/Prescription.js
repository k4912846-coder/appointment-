const mongoose = require("mongoose");

const prescriptionSchema =
  new mongoose.Schema(
    {
      patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
      doctorName: String,
      diagnosis: String,
      medicines: [String],
      date: String,
    },
    {
      timestamps: true,
    }
  );

module.exports = mongoose.model(
  "Prescription",
  prescriptionSchema
);