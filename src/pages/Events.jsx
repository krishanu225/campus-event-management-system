
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getSavedEvents } from "../data/events";
import "./Events.css";

function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    setEvents(getSavedEvents());
  }, []);

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="events-page">
      <h1>Upcoming Events</h1>
      <p>Discover and participate in exciting campus events.</p>

      <div className="event-filters">
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Technology">Technology</option>
          <option value="Cultural">Cultural</option>
          <option value="Sports">Sports</option>
          <option value="Workshop">Workshop</option>
        </select>
      </div>

      <div className="event-grid">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <div className="event-card" key={event.id}>
              <img
                src={
                  event.image ||
                  "https://via.placeholder.com/600x300?text=Campus+Event"
                }
                alt={event.title}
              />

              <div className="event-info">
                <span>{event.category}</span>
                <h2>{event.title}</h2>
                <p>📅 {event.date}</p>
                <p>📍 {event.location}</p>

                <Link
                  to={`/events/${event.id}`}
                  className="details-btn"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p>No events found.</p>
        )}
      </div>
    </div>
  );
}

export default Events;
