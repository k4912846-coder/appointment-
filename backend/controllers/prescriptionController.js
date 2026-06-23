const Prescription = require("../models/Prescription");

const getMyPrescriptions = async (req, res) => {
  try {
    const prescriptions =
      await Prescription.find();

    res.status(200).json(prescriptions);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getMyPrescriptions,
};