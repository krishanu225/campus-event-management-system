
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Discover Campus Events</h1>

        <p>
          Explore exciting events, connect with students,
          and make your college life memorable.
        </p>

        <Link to="/events" className="hero-btn">
          Explore Events
        </Link>
      </section>
    </div>
  );
}

export default Home;
