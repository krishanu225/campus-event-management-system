
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import Navbar from "./components/Navbar";

// Lazy-loaded pages
const Home = lazy(() => import("./pages/Home"));
const Events = lazy(() => import("./pages/Events"));
const EventDetails = lazy(() => import("./pages/EventDetails"));
const StudentRegistration = lazy(() => import("./pages/StudentRegistration"));
const MyRegistrations = lazy(() => import("./pages/MyRegistrations"));
const StudentDashboard = lazy(() => import("./pages/StudentDashboard"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Suspense
        fallback={
          <div className="loading">
            <h2>Loading Page...</h2>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/events" element={<Events />} />

          <Route path="/events/:id" element={<EventDetails />} />

          <Route path="/register" element={<StudentRegistration />} />

          <Route
            path="/my-registrations"
            element={<MyRegistrations />}
          />

          <Route
            path="/dashboard"
            element={<StudentDashboard />}
          />

          <Route
            path="/admin"
            element={<AdminDashboard />}
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
