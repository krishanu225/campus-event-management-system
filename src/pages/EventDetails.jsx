
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getSavedEvents } from "../data/events";
import "./EventDetails.css";

function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    const savedEvents = getSavedEvents();

    const selectedEvent = savedEvents.find(
      (item) => item.id === Number(id)
    );

    setEvent(selectedEvent || null);
  }, [id]);

  if (!event) {
    return (
      <div className="event-details">
        <h2>Event not found</h2>
        <Link to="/events">Back to Events</Link>
      </div>
    );
  }

  return (
    <div className="event-details">
      {event.image && (
        <img
          src={event.image}
          alt={event.title}
          className="details-image"
        />
      )}

      <h1>{event.title}</h1>

      <p><strong>Category:</strong> {event.category}</p>
      <p><strong>Date:</strong> {event.date}</p>
      <p><strong>Location:</strong> {event.location}</p>

      <h3>About This Event</h3>
      <p>{event.description || "No description available."}</p>

      <Link
        to={`/register?eventId=${event.id}`}
        className="register-btn"
      >
        Register Now
      </Link>
    </div>
  );
}

export default EventDetails;
