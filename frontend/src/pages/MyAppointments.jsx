import { useEffect, useState } from "react";
import API from "../services/api";

function MyAppointments() {
  const [appointments, setAppointments] =
    useState([]);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await API.get(
        "/appointments/my"
      );

      setAppointments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        background: "#f4f7fc",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#0d47a1",
        }}
      >
        My Appointments
      </h1>

      {appointments.length === 0 ? (
        <p
          style={{
            textAlign: "center",
            marginTop: "30px",
          }}
        >
          No appointments found
        </p>
      ) : (
        appointments.map((appt) => (
          <div
            key={appt._id}
            style={{
              background: "white",
              padding: "20px",
              margin: "20px auto",
              maxWidth: "600px",
              borderRadius: "12px",
              boxShadow:
                "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{appt.doctorName}</h3>

            <p>
              <strong>Date:</strong>{" "}
              {appt.date}
            </p>

            <p>
              <strong>Slot:</strong>{" "}
              {appt.slot}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default MyAppointments;