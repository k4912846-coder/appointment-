// function Doctors() {
//   return <h1>Doctors Page</h1>;
// }

// export default Doctors;
function Doctors() {
  const doctors = [
    {
      id: 1,
      name: "Dr. Sharma",
      specialization: "Cardiologist",
      experience: "10 Years",
    },
    {
      id: 2,
      name: "Dr. Patel",
      specialization: "Dermatologist",
      experience: "8 Years",
    },
    {
      id: 3,
      name: "Dr. Reddy",
      specialization: "Neurologist",
      experience: "12 Years",
    },
  ];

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
        Find Doctors
      </h1>

      <input
        type="text"
        placeholder="Search Doctor..."
        style={{
          width: "100%",
          maxWidth: "500px",
          display: "block",
          margin: "0 auto 30px",
          padding: "12px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      {doctors.map((doctor) => (
        <div
          key={doctor.id}
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "15px",
            boxShadow:
              "0px 5px 15px rgba(0,0,0,0.1)",
          }}
        >
          <h2>{doctor.name}</h2>

          <p>
            Specialization:
            {doctor.specialization}
          </p>

          <p>
            Experience:
            {doctor.experience}
          </p>

          <button
            style={{
              marginTop: "10px",
              padding: "10px 15px",
              background: "#2979ff",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Book Appointment
          </button>
        </div>
      ))}
    </div>
  );
}

export default Doctors;