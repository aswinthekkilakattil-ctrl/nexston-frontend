import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await api.get("/courses/");
      setCourses(response.data.results || response.data);
    } catch {
      setError("Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  const openCoursePopup = (course) => {
    if (course.is_enrolled) {
      navigate(`/course/${course.id}`);
      return;
    }
    setSelectedCourse(course);
  };

  const closeCoursePopup = () => {
    setSelectedCourse(null);
  };

  useEffect(() => {
    if (!selectedCourse) return;

    const onEsc = (event) => {
      if (event.key === "Escape") closeCoursePopup();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onEsc);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onEsc);
    };
  }, [selectedCourse]);

  if (loading) {
    return (
      <div className="dashboard-page dashboard-loading-wrap">
        <div className="dashboard-loading-text">Loading courses...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-bg-orb dashboard-bg-orb-top" />
      <div className="dashboard-bg-orb dashboard-bg-orb-bottom" />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <p className="dashboard-kicker">Career Pathways</p>
          <h1>Explore Our Careers</h1>
          <p className="dashboard-subtitle">
            Industry-level training programs curated for real-world skills.
          </p>
        </div>

        {error && (
          <div className="dashboard-error-box" role="alert">
            {error}
          </div>
        )}

        {courses.length === 0 ? (
          <div className="dashboard-empty-state">
            <h3>No courses available</h3>
            <p>New programs will be added soon.</p>
          </div>
        ) : (
          <div className="dashboard-grid">
            {courses.map((course) => (
              <article key={course.id} className="dashboard-card">
                {course.image && (
                  <img
                    src={course.image}
                    alt={course.title}
                    className="dashboard-card-image"
                    loading="lazy"
                  />
                )}

                <div className="dashboard-card-content">
                  <h2>{course.title}</h2>

                  <div className="dashboard-card-meta">
                    {course.is_enrolled && (
                      <span className="dashboard-status-badge">Enrolled</span>
                    )}
                  </div>

                  {!course.is_active ? (
                    <button
                      disabled
                      className="dashboard-button dashboard-button-disabled"
                    >
                      No Available Slots
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openCoursePopup(course)}
                      className="dashboard-button dashboard-button-primary"
                    >
                      View Programs
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selectedCourse && (
        <div
          className="dashboard-popup-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Program details"
          onClick={closeCoursePopup}
        >
          <div
            className="dashboard-popup-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="dashboard-popup-close"
              onClick={closeCoursePopup}
              aria-label="Close popup"
            >
              x
            </button>

            {selectedCourse.image && (
              <img
                src={selectedCourse.image}
                alt={selectedCourse.title}
                className="dashboard-popup-image"
                loading="lazy"
              />
            )}

            <h3>{selectedCourse.title}</h3>
            {selectedCourse.description ? (
              selectedCourse.description.includes("<") ? (
                <div
                  className="dashboard-popup-description"
                  dangerouslySetInnerHTML={{ __html: selectedCourse.description }}
                />
              ) : (
                <p className="dashboard-popup-description">
                  {selectedCourse.description}
                </p>
              )
            ) : (
              <p className="dashboard-popup-description">
                This program helps you build practical, job-ready skills.
              </p>
            )}

            <div className="dashboard-popup-actions">
              <Link
                to={`/course/${selectedCourse.id}`}
                className="dashboard-button dashboard-button-primary"
                onClick={closeCoursePopup}
              >
                Join Program
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
