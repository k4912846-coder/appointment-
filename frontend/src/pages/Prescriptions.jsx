import { useEffect, useState } from "react";
import API from "../services/api";

function Prescriptions() {
  const [prescriptions, setPrescriptions] = useState([]);

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const res = await API.get("/prescriptions");
      setPrescriptions(res.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f7fc",
        padding: "30px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#0d47a1",
          marginBottom: "30px",
        }}
      >
        My Prescriptions
      </h1>

      {prescriptions.length === 0 ? (
        <div style={{ textAlign: "center", fontSize: "18px", color: "#666" }}>
          No prescriptions found
        </div>
      ) : (
        prescriptions.map((prescription) => (
          <div
            key={prescription._id}
            style={{
              background: "white",
              maxWidth: "700px",
              margin: "20px auto",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0px 5px 15px rgba(0,0,0,0.1)",
              borderLeft: "6px solid #1565c0",
            }}
          >
            <div style={{ display: "flex", justifyContent: "between", alignItems: "center", flexWrap: "wrap", borderBottom: "1px solid #eee", paddingBottom: "10px", marginBottom: "15px" }}>
              <h2 style={{ color: "#1565c0", margin: 0 }}>
                {prescription.doctorName}
              </h2>
              <span style={{ color: "#777", fontSize: "14px", marginLeft: "auto" }}>
                <strong>Date:</strong> {prescription.date}
              </span>
            </div>

            <p style={{ margin: "10px 0" }}>
              <strong>Diagnosis:</strong> {prescription.diagnosis || "General Checkup"}
            </p>

            <h3 style={{ color: "#0d47a1", marginTop: "20px", fontSize: "18px" }}>
              💊 Rx - Advised Medications
            </h3>
            
            <ul style={{ paddingLeft: "20px", listStyleType: "square" }}>
              {prescription.medicines && prescription.medicines.length > 0 ? (
                prescription.medicines.map((medicine, index) => (
                  <li key={index} style={{ marginBottom: "8px", fontSize: "16px", color: "#333" }}>
                    {medicine}
                  </li>
                ))
              ) : (
                <li style={{ color: "#777", listStyleType: "none" }}>No specific medicines listed.</li>
              )}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}

export default Prescriptions;