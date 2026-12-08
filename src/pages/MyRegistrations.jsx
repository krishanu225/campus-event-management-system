
import { useState, useEffect } from "react";
import "./MyRegistrations.css";

const eventData = [
  {
    id: 1,
    title: "Annual Tech Fest",
    date: "20 December 2026",
    location: "Main Auditorium"
  },
  {
    id: 2,
    title: "Cultural Festival",
    date: "25 December 2026",
    location: "College Ground"
  },
  {
    id: 3,
    title: "Coding Competition",
    date: "28 December 2026",
    location: "Computer Lab"
  }
];

function MyRegistrations() {
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    const savedRegistrations = JSON.parse(
      localStorage.getItem("registrations") || "[]"
    );

    setRegistrations(savedRegistrations);
  }, []);

  const handleCancel = (registrationId) => {
    const updatedRegistrations = registrations.filter(
      (item) => item.registrationId !== registrationId
    );

    localStorage.setItem(
      "registrations",
      JSON.stringify(updatedRegistrations)
    );

    setRegistrations(updatedRegistrations);
  };

  return (
    <div className="my-registrations">
      <h1>My Registrations</h1>
      <p>View and manage your registered campus events.</p>

      {registrations.length === 0 ? (
        <div className="empty-registration">
          <h2>No Registrations Found</h2>
          <p>You have not registered for any events yet.</p>
        </div>
      ) : (
        <div className="registration-list">
          {registrations.map((registration) => {
            const event = eventData.find(
              (item) => item.id === Number(registration.eventId)
            );

            return (
              <div
                className="registration-card"
                key={registration.registrationId}
              >
                <h2>{event ? event.title : "Event Not Found"}</h2>

                <p><strong>Student:</strong> {registration.name}</p>
                <p><strong>Email:</strong> {registration.email}</p>
                <p><strong>Student ID:</strong> {registration.studentId}</p>
                <p><strong>Date:</strong> {event?.date || "Not available"}</p>
                <p><strong>Location:</strong> {event?.location || "Not available"}</p>

                <button
                  onClick={() =>
                    handleCancel(registration.registrationId)
                  }
                >
                  Cancel Registration
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MyRegistrations;
