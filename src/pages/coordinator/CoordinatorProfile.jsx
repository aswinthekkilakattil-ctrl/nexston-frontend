import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
const API = import.meta.env.VITE_API_BASE;

function CoordinatorProfile() {
  const [profile, setProfile] = useState(null);
  const token = localStorage.getItem("auth_token");
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API}/coordinator/profile/`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
      .then(res => res.json())
      .then(data => setProfile(data));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("coord_user");
    navigate("/coordinator/login");
  };

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="bg-white p-6 rounded shadow max-w-xl">
      <h2 className="text-xl font-bold mb-4">My Profile</h2>

      <img
        src={profile.photo}
        className="w-32 h-32 rounded-full object-cover mb-4"
      />

      <p><b>Name:</b> {profile.full_name}</p>
        <p><b>ID:</b> {profile.coordinator_id}</p>
      <p><b>Email:</b> {profile.email}</p>
      <p><b>Phone:</b> {profile.phone}</p>
      <p><b>College:</b> {profile.college_name}</p>
      <p><b>Address:</b> {profile.address}</p>

      <button
        onClick={handleLogout}
        className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
      >
        Logout
      </button>
    </div>
  );
}

export default CoordinatorProfile;
