
import { useEffect, useState } from "react";
import { defaultEvents } from "../data/events";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [events, setEvents] = useState(() => {
    const savedEvents = localStorage.getItem("events");

    return savedEvents
      ? JSON.parse(savedEvents)
      : defaultEvents;
  });

  const [formData, setFormData] = useState({
    title: "",
    category: "Technology",
    date: "",
    location: "",
    description: "",
    image: ""
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId !== null) {
      setEvents(
        events.map((event) =>
          event.id === editingId
            ? { ...formData, id: editingId }
            : event
        )
      );
      setEditingId(null);
    } else {
      setEvents([
        ...events,
        { ...formData, id: Date.now() }
      ]);
    }

    setFormData({
      title: "",
      category: "Technology",
      date: "",
      location: "",
      description: "",
      image: ""
    });
  };

  const handleEdit = (event) => {
    setFormData({
      title: event.title,
      category: event.category,
      date: event.date,
      location: event.location,
      description: event.description || "",
      image: event.image || ""
    });

    setEditingId(event.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      setEvents(events.filter((event) => event.id !== id));
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);

    setFormData({
      title: "",
      category: "Technology",
      date: "",
      location: "",
      description: "",
      image: ""
    });
  };

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <p>Manage all campus events from one place.</p>

      <div className="admin-content">
        <div className="admin-form">
          <h2>{editingId !== null ? "Edit Event" : "Add New Event"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="title"
              placeholder="Event Title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="Technology">Technology</option>
              <option value="Cultural">Cultural</option>
              <option value="Sports">Sports</option>
              <option value="Workshop">Workshop</option>
            </select>

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="location"
              placeholder="Event Location"
              value={formData.location}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Event Description"
              value={formData.description}
              onChange={handleChange}
              required
            />

            <input
              type="url"
              name="image"
              placeholder="Event Image URL"
              value={formData.image}
              onChange={handleChange}
            />

            <button type="submit">
              {editingId !== null ? "Update Event" : "Add Event"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="cancel-edit"
                onClick={handleCancelEdit}
              >
                Cancel Edit
              </button>
            )}
          </form>
        </div>

        <div className="admin-event-list">
          <h2>Manage Events ({events.length})</h2>

          {events.length === 0 ? (
            <p>No events available.</p>
          ) : (
            events.map((event) => (
              <div className="admin-event-card" key={event.id}>
                <div>
                  <h3>{event.title}</h3>
                  <p>{event.category}</p>
                  <p>{event.date}</p>
                  <p>{event.location}</p>
                </div>

                <div className="admin-buttons">
                  <button onClick={() => handleEdit(event)}>
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(event.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
