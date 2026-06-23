import { useNavigate } from "react-router-dom";
function Dashboard() {
  const navigate = useNavigate();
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
        Online Consultation System
      </h1>

      <h2
        style={{
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        Welcome User 👋
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        <div style={cardStyle} onClick={() => navigate("/book-appointment")}>
          <h3>📅 Book Appointment</h3>
          <p>Schedule consultation with doctors.</p>
        </div>

        <div style={cardStyle} onClick={() => navigate("/doctors")}>
          <h3>👨‍⚕️ Find Doctors</h3>
          <p>Search doctors by specialization.</p>
        </div>

        <div style={cardStyle}
        onClick={() => navigate("/symptom-checker")}>
          <h3>🤖 Symptom Checker</h3>
          <p>Analyze symptoms and get suggestions.</p>
        </div>

        <div style={cardStyle} onClick={() => navigate("/my-appointments")}>
          <h3>📋 My Appointments</h3>
          <p>View booked appointments.</p>
        </div>

        <div style={cardStyle} onClick={() => navigate("/prescriptions")}>
          <h3>💊 Prescriptions</h3>
          <p>Access previous prescriptions.</p>
        </div>

        <div style={cardStyle}
        onClick={() => navigate("/profile")}>
          <h3>👤 Profile</h3>
          <p>Manage account settings.</p>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: "25px",
  borderRadius: "15px",
  boxShadow: "0px 5px 15px rgba(0,0,0,0.1)",
  cursor: "pointer",
  transition: "0.3s",
  textAlign: "center",
};

export default Dashboard;