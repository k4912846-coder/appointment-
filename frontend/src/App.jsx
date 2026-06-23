import ProtectedRoute from "./components/ProtectedRoute";
import Doctors from "./pages/Doctors";
import BookAppointment from "./pages/BookAppointment";
import SymptomChecker from "./pages/SymptomChecker";
import MyAppointments from "./pages/MyAppointments";
import Prescriptions from "./pages/Prescriptions";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";

import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/doctors" element={<Doctors />} />
        <Route path="/book-appointment" element={<BookAppointment />} />
        <Route path="/symptom-checker" element={<SymptomChecker />} />
        <Route path="/my-appointments" element={<MyAppointments />} />
        <Route path="/prescriptions" element={<Prescriptions />} />
        <Route path="/profile" element={<Profile />} />

        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;