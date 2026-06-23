// function SymptomChecker() {
//   return <h1>Symptom Checker Page</h1>;
// }

// export default SymptomChecker;
import { useState } from "react";

function SymptomChecker() {
  const [symptom, setSymptom] = useState("");
  const [result, setResult] = useState("");

  const analyzeSymptom = () => {
    const text = symptom.toLowerCase();

    if (
      text.includes("chest pain") ||
      text.includes("heart")
    ) {
      setResult(
        "Possible cardiovascular issue. Recommended Specialist: Cardiologist."
      );
    }
    else if (
      text.includes("skin") ||
      text.includes("rash")
    ) {
      setResult(
        "Possible skin condition. Recommended Specialist: Dermatologist."
      );
    }
    else if (
      text.includes("headache") ||
      text.includes("migraine")
    ) {
      setResult(
        "Possible neurological issue. Recommended Specialist: Neurologist."
      );
    }
    else if (
      text.includes("bone") ||
      text.includes("joint")
    ) {
      setResult(
        "Possible orthopedic issue. Recommended Specialist: Orthopedic Doctor."
      );
    }
    else {
      setResult(
        "Please consult a General Physician for further evaluation."
      );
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
        AI Symptom Checker
      </h1>

      <div
        style={{
          background: "white",
          maxWidth: "700px",
          margin: "auto",
          padding: "30px",
          borderRadius: "15px",
          boxShadow:
            "0px 5px 15px rgba(0,0,0,0.1)",
        }}
      >
        <textarea
          rows="5"
          value={symptom}
          onChange={(e) =>
            setSymptom(e.target.value)
          }
          placeholder="Describe your symptoms..."
          style={{
            width: "100%",
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            resize: "none",
          }}
        />

        <button
          onClick={analyzeSymptom}
          style={{
            marginTop: "20px",
            width: "100%",
            padding: "12px",
            background: "#2979ff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Analyze Symptoms
        </button>

        {result && (
          <div
            style={{
              marginTop: "25px",
              background: "#e8f0fe",
              padding: "15px",
              borderRadius: "10px",
            }}
          >
            <h3>Result</h3>
            <p>{result}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default SymptomChecker;