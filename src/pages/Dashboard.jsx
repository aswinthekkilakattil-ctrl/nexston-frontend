import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-xl font-medium text-gray-700 animate-pulse">
          Loading courses…
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6 lg:px-10 font-[Inter]">

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900">
          🎓 Explore Our Careers
        </h1>
        <p className="text-gray-600 mt-2 text-lg">
          Industry-level training programs curated for real-world skills.
        </p>
      </div>

      {error && (
        <div className="max-w-7xl mx-auto mb-6">
          <div className="bg-red-100 text-red-700 p-4 rounded-lg">
            {error}
          </div>
        </div>
      )}

      {/* Courses */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all border border-gray-200 overflow-hidden"
          >

            {/* ✅ IMAGE */}
            {course.image && (
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-48 object-cover"
                loading="lazy"
              />
            )}

            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                {course.title}
              </h2>

              <p className="text-gray-600 line-clamp-3 mb-4">
                {course.description}
              </p>

              <div className="flex items-center justify-between mb-4">
                {course.is_enrolled && (
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                    ✔ Enrolled
                  </span>
                )}
              </div>

              {!course.is_active ? (
                <button
                  disabled
                  className="w-full py-2 bg-gray-400 text-white rounded-md font-semibold cursor-not-allowed"
                >
                  ❌ No Available Slots
                </button>
              ) : (
                <Link
                  to={`/course/${course.id}`}
                  className="w-full block text-center py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-semibold transition"
                >
                  View Programs →
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      {courses.length === 0 && (
        <div className="text-center py-20">
          <h3 className="text-2xl font-semibold text-gray-700">
            No courses available
          </h3>
          <p className="text-gray-500 mt-2">
            New programs will be added soon.
          </p>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
