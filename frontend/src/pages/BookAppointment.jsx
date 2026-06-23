// function BookAppointment() {
//   return <h1>Book Appointment Page</h1>;
// }

// export default BookAppointment;
import { useState } from "react";
import API from "../services/api";


function BookAppointment() {
  const [date, setDate] = useState("");
const [doctorName] = useState("Dr. Sharma");
  const token = localStorage.getItem("token"); 
  const [selectedSlot, setSelectedSlot] =
    useState("");


  const slots = [
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
  ];

  // const handleBooking = () => {
  //   if (!selectedSlot) {
  //     alert("Please select a slot");
  //     return;
  //   }

  //   alert(
  //     `Appointment Booked at ${selectedSlot}`
  //   );
  // };
  const handleBooking = async () => {
  if (!selectedSlot || !date) {
    alert("Please select date and slot");
    return;
  }

  try {

    const token = localStorage.getItem("token");
    const res = await API.post(
      "/appointments/book",
      {
        doctorName: "Dr. Sharma",
        date,
        slot: selectedSlot,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("SUCCESS:", res.data);

    alert("Appointment booked successfully!");
  } catch (err) {
  console.log("FULL ERROR:", err);
  console.log("RESPONSE:", err.response);
  console.log("DATA:", err.response?.data);

  alert("Booking failed");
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
        Book Appointment
      </h1>

      <div
        style={{
          background: "white",
          maxWidth: "600px",
          margin: "auto",
          padding: "30px",
          borderRadius: "15px",
          boxShadow:
            "0px 5px 15px rgba(0,0,0,0.1)",
        }}
      >
        <label>Doctor Name</label>

        <input
          type="text"
          value="Dr. Sharma"
          readOnly
          style={inputStyle}
        />

        <label>Select Date</label>

        {/* <input
          type="date"
          style={inputStyle}
        /> */}
        <input
  type="date"
  style={inputStyle}
  value={date}
  onChange={(e) => setDate(e.target.value)}
/>

        <h3>Available Slots</h3>

        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginTop: "15px",
          }}
        >
          {slots.map((slot) => (
            <button
              key={slot}
              onClick={() =>
                setSelectedSlot(slot)
              }
              style={{
                padding: "10px",
                borderRadius: "8px",
                border:
                  selectedSlot === slot
                    ? "2px solid blue"
                    : "1px solid gray",
                cursor: "pointer",
              }}
            >
              {slot}
            </button>
          ))}
        </div>

        <button
          onClick={handleBooking}
          style={{
            width: "100%",
            marginTop: "30px",
            padding: "12px",
            border: "none",
            background: "#2979ff",
            color: "white",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  marginBottom: "20px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  boxSizing: "border-box",
};

export default BookAppointment;