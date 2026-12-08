
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./StudentDashboard.css";

function StudentDashboard() {
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    const savedRegistrations = JSON.parse(
      localStorage.getItem("registrations") || "[]"
    );

    setRegistrations(savedRegistrations);
  }, []);

  return (
    <div className="student-dashboard">
      <div className="dashboard-heading">
        <h1>Student Dashboard</h1>
        <p>Welcome to your Campus Events dashboard.</p>
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-card">
          <h2>{registrations.length}</h2>
          <p>My Registrations</p>
        </div>

        <div className="dashboard-card">
          <h2>3</h2>
          <p>Available Events</p>
        </div>

        <div className="dashboard-card">
          <h2>2026</h2>
          <p>Academic Year</p>
        </div>
      </div>

      <div className="dashboard-actions">
        <h2>Quick Actions</h2>

        <div className="action-links">
          <Link to="/events">Explore Events</Link>
          <Link to="/my-registrations">My Registrations</Link>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
