
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./StudentRegistration.css";

function StudentRegistration() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const eventId = searchParams.get("eventId") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    studentId: "",
    department: "",
    phone: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const registrations = JSON.parse(
      localStorage.getItem("registrations") || "[]"
    );

    const alreadyRegistered = registrations.some(
      (item) =>
        item.email === formData.email &&
        item.eventId === eventId
    );

    if (alreadyRegistered) {
      setError("You have already registered for this event.");
      return;
    }

    const newRegistration = {
      ...formData,
      eventId,
      registrationId: Date.now()
    };

    registrations.push(newRegistration);

    localStorage.setItem(
      "registrations",
      JSON.stringify(registrations)
    );

    alert("Registration successful!");

    navigate("/my-registrations");
  };

  return (
    <div className="registration-page">
      <div className="registration-container">
        <h1>Student Registration</h1>
        <p>Fill in your details to register for an event.</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="studentId"
            placeholder="Student ID"
            value={formData.studentId}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button type="submit">Register Now</button>
        </form>
      </div>
    </div>
  );
}

export default StudentRegistration;
