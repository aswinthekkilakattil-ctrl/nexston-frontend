import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const emptyForm = {
  email: "",
  role: "student",
  password: "",
  is_active: true,
  is_staff: false,
};

const emptyProfile = {
  full_name: "",
  phone: "",
  linkedin_url: "",
  website_url: "",
  gender: "",
  college_name: "",
  github_url: "",
  batch: "",
  address: "",
  coordinator_id: "",
};

const roles = ["admin", "student", "coordinator", "seo"];

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [roleFilter, setRoleFilter] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [profile, setProfile] = useState(emptyProfile);

  const query = useMemo(() => {
    const params = new URLSearchParams();
    if (roleFilter) params.set("role", roleFilter);
    if (search.trim()) params.set("search", search.trim());
    const value = params.toString();
    return value ? `?${value}` : "";
  }, [roleFilter, search]);

  const loadUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get(`/admin/users/${query}`);
      setUsers(res.data || []);
    } catch (err) {
      setError(err?.response?.data?.error || "Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, [query]);

  const resetForm = () => {
    setForm(emptyForm);
    setProfile(emptyProfile);
    setEditingId(null);
  };

  const buildPayload = () => {
    const payload = { ...form, profile: {} };
    if (!payload.password) delete payload.password;

    if (payload.role === "admin") {
      payload.profile = {
        full_name: profile.full_name,
        phone: profile.phone,
        linkedin_url: profile.linkedin_url,
        website_url: profile.website_url,
      };
    } else if (payload.role === "seo") {
      payload.profile = { full_name: profile.full_name };
    } else if (payload.role === "student") {
      payload.profile = {
        full_name: profile.full_name,
        gender: profile.gender,
        phone: profile.phone,
        college_name: profile.college_name,
        github_url: profile.github_url,
        batch: profile.batch,
      };
    } else if (payload.role === "coordinator") {
      payload.profile = {
        full_name: profile.full_name,
        email: form.email,
        phone: profile.phone,
        address: profile.address,
        college_name: profile.college_name,
      };
    }

    return payload;
  };

  const submitUser = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      const payload = buildPayload();
      if (editingId) {
        await api.patch(`/admin/users/${editingId}/`, payload);
        setMessage("User updated successfully.");
      } else {
        await api.post("/admin/users/", payload);
        setMessage("User created successfully.");
      }
      resetForm();
      loadUsers();
    } catch (err) {
      const detail =
        err?.response?.data?.error ||
        err?.response?.data?.detail ||
        "Failed to save user.";
      setError(typeof detail === "string" ? detail : JSON.stringify(detail));
    }
  };

  const startEdit = (user) => {
    setEditingId(user.id);
    setForm({
      email: user.email,
      role: user.role,
      password: "",
      is_active: user.is_active,
      is_staff: user.is_staff,
    });
    setProfile({
      ...emptyProfile,
      ...(user.profile || {}),
    });
  };

  const removeUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    setError("");
    setMessage("");
    try {
      await api.delete(`/admin/users/${id}/`);
      setMessage("User deleted successfully.");
      if (editingId === id) resetForm();
      loadUsers();
    } catch (err) {
      setError(err?.response?.data?.error || "Failed to delete user.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div>
          <h1 className="text-3xl font-bold text-slate-900">Admin User Management</h1>
          <p className="text-slate-600">GET, POST, PATCH, DELETE users and update roles.</p>
          </div>
          <Link to="/admin" className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">
            Back
          </Link>
        </div>

        {message && <div className="rounded border border-green-300 bg-green-50 px-3 py-2 text-green-700">{message}</div>}
        {error && <div className="rounded border border-red-300 bg-red-50 px-3 py-2 text-red-700">{error}</div>}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">{editingId ? "Edit User" : "Create User"}</h2>
            <form onSubmit={submitUser} className="space-y-3">
              <div>
                <label className="text-sm font-medium">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Role</label>
                <select
                  value={form.role}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, role: e.target.value }));
                    setProfile(emptyProfile);
                  }}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                >
                  {roles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>
              {form.role === "admin" && (
                <>
                  <div>
                    <label className="text-sm font-medium">Full name</label>
                    <input
                      type="text"
                      value={profile.full_name}
                      onChange={(e) => setProfile((prev) => ({ ...prev, full_name: e.target.value }))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Phone</label>
                    <input
                      type="text"
                      value={profile.phone}
                      onChange={(e) => setProfile((prev) => ({ ...prev, phone: e.target.value }))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">LinkedIn URL</label>
                    <input
                      type="url"
                      value={profile.linkedin_url}
                      onChange={(e) => setProfile((prev) => ({ ...prev, linkedin_url: e.target.value }))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Website URL</label>
                    <input
                      type="url"
                      value={profile.website_url}
                      onChange={(e) => setProfile((prev) => ({ ...prev, website_url: e.target.value }))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    />
                  </div>
                </>
              )}
              {form.role === "seo" && (
                <div>
                  <label className="text-sm font-medium">Full name</label>
                  <input
                    type="text"
                    value={profile.full_name}
                    onChange={(e) => setProfile((prev) => ({ ...prev, full_name: e.target.value }))}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  />
                </div>
              )}
              {form.role === "student" && (
                <>
                  <div>
                    <label className="text-sm font-medium">Full name</label>
                    <input
                      type="text"
                      value={profile.full_name}
                      onChange={(e) => setProfile((prev) => ({ ...prev, full_name: e.target.value }))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Gender</label>
                    <select
                      value={profile.gender}
                      onChange={(e) => setProfile((prev) => ({ ...prev, gender: e.target.value }))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    >
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Phone</label>
                    <input
                      type="text"
                      value={profile.phone}
                      onChange={(e) => setProfile((prev) => ({ ...prev, phone: e.target.value }))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">College name</label>
                    <input
                      type="text"
                      value={profile.college_name}
                      onChange={(e) => setProfile((prev) => ({ ...prev, college_name: e.target.value }))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Github URL</label>
                    <input
                      type="url"
                      value={profile.github_url}
                      onChange={(e) => setProfile((prev) => ({ ...prev, github_url: e.target.value }))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Batch</label>
                    <input
                      type="text"
                      value={profile.batch}
                      onChange={(e) => setProfile((prev) => ({ ...prev, batch: e.target.value }))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    />
                  </div>
                </>
              )}
              {form.role === "coordinator" && (
                <>
                  {profile.coordinator_id && (
                    <div>
                      <label className="text-sm font-medium">Coordinator ID</label>
                      <input
                        type="text"
                        value={profile.coordinator_id}
                        readOnly
                        className="w-full rounded-lg border border-slate-300 bg-slate-100 px-3 py-2"
                      />
                    </div>
                  )}
                  <div>
                    <label className="text-sm font-medium">Full name</label>
                    <input
                      type="text"
                      value={profile.full_name}
                      onChange={(e) => setProfile((prev) => ({ ...prev, full_name: e.target.value }))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Phone</label>
                    <input
                      type="text"
                      value={profile.phone}
                      onChange={(e) => setProfile((prev) => ({ ...prev, phone: e.target.value }))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Address</label>
                    <textarea
                      value={profile.address}
                      onChange={(e) => setProfile((prev) => ({ ...prev, address: e.target.value }))}
                      rows={3}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">College name</label>
                    <input
                      type="text"
                      value={profile.college_name}
                      onChange={(e) => setProfile((prev) => ({ ...prev, college_name: e.target.value }))}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2"
                    />
                  </div>
                </>
              )}
              <div>
                <label className="text-sm font-medium">Password {editingId ? "(optional)" : ""}</label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2"
                  required={!editingId}
                />
              </div>
              <label className="inline-flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) => setForm((prev) => ({ ...prev, is_active: e.target.checked }))}
                />
                Is active
              </label>
              <label className="inline-flex items-center gap-2 text-sm ml-4">
                <input
                  type="checkbox"
                  checked={form.is_staff}
                  onChange={(e) => setForm((prev) => ({ ...prev, is_staff: e.target.checked }))}
                />
                Is staff
              </label>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="rounded-lg bg-[#681EAB] px-4 py-2 font-semibold text-white hover:bg-[#5a1995]"
                >
                  {editingId ? "Update User" : "Create User"}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg bg-slate-200 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-300"
                >
                  Reset
                </button>
              </div>
            </form>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">Users</h2>
            <div className="mb-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="rounded-lg border border-slate-300 px-3 py-2"
              >
                <option value="">All roles</option>
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search email"
                className="rounded-lg border border-slate-300 px-3 py-2"
              />
            </div>

            {loading ? (
              <p className="text-slate-500">Loading users...</p>
            ) : (
              <div className="max-h-[560px] overflow-auto space-y-2">
                {users.map((user) => (
                  <div key={user.id} className="rounded-lg border border-slate-200 p-3">
                    <p className="font-semibold text-slate-900">{user.email}</p>
                    <p className="text-sm text-slate-600">
                      Role: {user.role} | Active: {String(user.is_active)} | Staff: {String(user.is_staff)}
                    </p>
                    {user.profile?.full_name ? (
                      <p className="text-xs text-slate-500 mt-1">Name: {user.profile.full_name}</p>
                    ) : null}
                    <div className="mt-2 flex gap-2">
                      <button
                        onClick={() => startEdit(user)}
                        className="rounded bg-slate-800 px-3 py-1.5 text-sm text-white"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => removeUser(user.id)}
                        className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
                {!users.length && <p className="text-slate-500">No users found.</p>}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
