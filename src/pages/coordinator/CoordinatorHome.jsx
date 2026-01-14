import { useEffect, useState } from "react";
const API = import.meta.env.VITE_API_BASE;

function CoordinatorHome() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [error, setError] = useState("");

  const token = localStorage.getItem("auth_token");

  const fetchContacts = async () => {
    const res = await fetch(`${API}/coordinator/contacts/`, {
      headers: { Authorization: `Token ${token}` },
    });
    const data = await res.json();
    setRows(data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = async () => {
    setError("");
    if (!form.name || !form.email || !form.phone) {
      setError("Fill all fields");
      return;
    }

    try {
      const res = await fetch(`${API}/coordinator/contacts/add/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
        return;
      }

      setForm({ name: "", email: "", phone: "" });
      fetchContacts();

    } catch {
      setError("Server error");
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Coordinator Dashboard</h2>

      {error && <p className="text-red-600 text-sm mb-2">{error}</p>}

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">Account</th>
            <th className="border p-2">Payment</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {/* Input Row */}
          <tr>
            <td className="border p-2">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
                placeholder="Full Name"
              />
            </td>

            <td className="border p-2">
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
                placeholder="Email"
              />
            </td>

            <td className="border p-2">
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
                placeholder="Phone Number"
              />
            </td>

            {/* Empty Account column */}
            <td className="border p-2 text-center">—</td>

            {/* Empty Payment column */}
            <td className="border p-2 text-center">—</td>

            {/* Add button ONLY in Action column */}
            <td className="border p-2 text-center">
              <button
                onClick={handleAdd}
                className="bg-indigo-600 text-white px-4 py-1 rounded"
              >
                Add
              </button>
            </td>
          </tr>

          {/* Existing Rows */}
          {rows.map((r, i) => (
            <tr key={i}>
              <td className="border p-2">{r.name}</td>
              <td className="border p-2">{r.email}</td>
              <td className="border p-2">{r.phone}</td>

              <td className="border p-2 text-center text-green-600">
                {r.is_student ? "✔" : "—"}
              </td>

              <td className="border p-2 text-center text-blue-600">
                {r.is_enrolled ? "✔" : "—"}
              </td>

              <td className="border p-2 text-center">
                <button
                  disabled={!r.is_enrolled}
                  className={`px-3 py-1 rounded text-white text-sm ${
                    r.is_enrolled
                      ? "bg-emerald-600"
                      : "bg-gray-400 cursor-not-allowed"
                  }`}
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CoordinatorHome;
