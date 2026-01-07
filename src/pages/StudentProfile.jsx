import { useEffect, useState } from "react";
import api from "../services/api";

export default function StudentProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ================= FETCH PROFILE =================
  useEffect(() => {
    api
      .get("/student/profile/")
      .then((res) => {
        setProfile(res.data);
        setError("");
      })
      .catch(() => {
        setError("Unable to load profile");
      })
      .finally(() => setLoading(false));
  }, []);

  // ================= HANDLE CHANGE =================
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  // ================= SAVE PROFILE =================
  const handleSave = async () => {
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const res = await api.patch("/student/profile/", {
        full_name: profile.full_name,
        phone: profile.phone,
        college_name: profile.college_name,
        github_url: profile.github_url,
      });

      setProfile(res.data);
      setEditing(false);
      setSuccess("Profile updated successfully");
    } catch {
      setError("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  // ================= STATES =================
  if (loading) {
    return (
      <div className="p-6 text-gray-500">
        Loading profile…
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6 text-gray-500">
        No profile data available.
      </div>
    );
  }

  // ================= UI =================
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            My Profile
          </h1>
          <p className="text-sm text-gray-500">
            Manage your personal information
          </p>
        </div>

        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm"
          >
            Edit Profile
          </button>
        )}
      </div>

      {/* PROFILE CARD */}
      <div className="bg-white border rounded-xl shadow-sm p-6">

        {success && (
          <div className="mb-4 text-sm text-green-600 bg-green-50 px-4 py-2 rounded">
            {success}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <Field label="Email" value={profile.email} disabled />

          <Field
            label="Full Name"
            name="full_name"
            value={profile.full_name}
            editable={editing}
            onChange={handleChange}
          />

          <Field
            label="Phone"
            name="phone"
            value={profile.phone}
            editable={editing}
            onChange={handleChange}
          />

          <Field
            label="College"
            name="college_name"
            value={profile.college_name}
            editable={editing}
            onChange={handleChange}
          />

          <Field
            label="GitHub URL"
            name="github_url"
            value={profile.github_url}
            editable={editing}
            onChange={handleChange}
          />
        </div>

        <p className="text-xs text-gray-400 mt-6">
          Account created on{" "}
          {new Date(profile.created_at).toDateString()}
        </p>

        {editing && (
          <div className="flex gap-3 mt-6">
            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg text-sm disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save Changes"}
            </button>

            <button
              onClick={() => setEditing(false)}
              className="border px-5 py-2 rounded-lg text-sm"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= FIELD COMPONENT ================= */

function Field({ label, value, name, editable, onChange, disabled }) {
  return (
    <div>
      <p className="text-xs text-gray-500 mb-1">{label}</p>

      {editable && !disabled ? (
        <input
          type="text"
          name={name}
          value={value || ""}
          onChange={onChange}
          className="w-full border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500"
        />
      ) : (
        <div className="text-sm text-gray-900 bg-gray-50 border rounded-md px-3 py-2">
          {value || "—"}
        </div>
      )}
    </div>
  );
}
