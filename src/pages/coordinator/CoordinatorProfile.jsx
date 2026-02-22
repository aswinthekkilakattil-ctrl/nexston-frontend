import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_BASE;
const token = sessionStorage.getItem("access");

function CoordinatorProfile() {
  const [profile, setProfile] = useState(null);
  // const token = sessionStorage.getItem("auth_token");
  const navigate = useNavigate();

 useEffect(() => {
  const token = sessionStorage.getItem("access");

  fetch(`${API}/coordinator/profile/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then(res => {
      if (!res.ok) throw new Error("Unauthorized");
      return res.json();
    })
    .then(data => setProfile(data))
    .catch(err => {
      console.error(err);
      navigate("/coordinator/login");
    });
}, []);

  const handleLogout = () => {
  sessionStorage.removeItem("access");
  sessionStorage.removeItem("refresh");

  navigate("/coordinator/login");
};


  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Loading profile...</p>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 flex justify-center px-4 py-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-6 sm:p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-6 text-center sm:text-left">
          <img
            src={profile.photo}
            alt="Profile"
            className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-4 border-indigo-100"
          />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              {profile.full_name}
            </h2>
            <p className="text-sm text-gray-500">
              Coordinator ID: {profile.coordinator_id}
            </p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          {[
            ["Email", profile.email],
            ["Phone", profile.phone],
            ["College", profile.college_name],
            ["Address", profile.address],
          ].map(([label, value]) => (
            <div key={label} className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-500">{label}</p>
              <p className="font-medium text-gray-900 break-words">{value}</p>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-8">
          <button
            onClick={handleLogout}
            className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition"
          >
            Logout
          </button>
        </div>
      </div>
    </section>
  );
}

export default CoordinatorProfile;
