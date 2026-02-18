import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const API = import.meta.env.VITE_API_BASE;

function CoordinatorHome() {
  const { user, loading, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [error, setError] = useState("");

  // ================= AUTH GUARD =================
  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        navigate("/login");
      } else if (user.role !== "coordinator") {
        navigate("/");
      }
    }
  }, [loading, isAuthenticated, user, navigate]);

  // ================= FETCH CONTACTS =================
  const fetchContacts = async () => {
    try {
      const token = localStorage.getItem("auth_token");

      const res = await fetch(`${API}/coordinator/contacts/`, {
        headers: { Authorization: `Token ${token}` },
      });

      const data = await res.json();
      setRows(data);
    } catch {
      setError("Failed to load contacts");
    }
  };

  useEffect(() => {
    if (user && user.role === "coordinator") {
      fetchContacts();
    }
  }, [user]);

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
      const token = localStorage.getItem("auth_token");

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
        setError(data.error || "Something went wrong");
        return;
      }

      setForm({ name: "", email: "", phone: "" });
      fetchContacts();
    } catch {
      setError("Server error");
    }
  };

  // ================= LOADING STATE =================
  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  if (!user || user.role !== "coordinator") {
    return null;
  }

  return (
    <div className="bg-white p-4 md:p-6 rounded-xl shadow-lg">
      <h2 className="text-xl md:text-2xl font-bold mb-4">
        Coordinator Dashboard
      </h2>

      <div className="mb-4 text-sm text-gray-600">
        Logged in as: <strong>{user.email}</strong>
      </div>

      <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6 border-b pb-2 inline-block">
  🎓 Student Details
</h2>
<br />


      {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

      {/* ================= INPUT SECTION ================= */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="border rounded px-3 py-2"
          placeholder="Full Name"
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          className="border rounded px-3 py-2"
          placeholder="Email"
        />
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          className="border rounded px-3 py-2"
          placeholder="Phone Number"
        />
        <button
          onClick={handleAdd}
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded px-4 py-2 transition"
        >
          Add Student
        </button>
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Phone</th>
              <th className="border p-2">Account</th>
              <th className="border p-2">Payment</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td className="border p-2">{r.name}</td>
                <td className="border p-2">{r.email}</td>
                <td className="border p-2">{r.phone}</td>

                <td className="border p-2 text-center text-green-600">
                  {r.is_student ? "✔" : "—"}
                </td>

                <td className="border p-2">
                {r.selected_other_coordinator ? (
                  <span className="text-red-600 text-xs font-medium">
                    Choosed Another Coordinator
                  </span>

                ) : r.is_paid ? (
                  <span className="text-green-700 text-xs font-semibold">
                    ✅ Amount Credited
                  </span>

                ) : r.payout_status === "pending" ? (
                  <span className="text-orange-600 text-xs font-medium">
                    ⏳ Payout Requested
                  </span>

                ) : r.selected_this_coordinator && r.courses?.length > 0 ? (
                  r.courses.map((course, index) => (
                    <div key={index}>
                      <div className="text-indigo-600 font-medium">
                        {course.course_title}
                      </div>
                      <div className="text-gray-500 text-xs">
                        ₹{course.amount_paid}
                      </div>
                    </div>
                  ))
                ) : r.is_student ? (
                  <span className="text-gray-400 text-xs">
                    Account Created (Not Enrolled)
                  </span>
                ) : (
                  <span className="text-gray-400 text-xs">
                    Not Registered
                  </span>
                )}
              </td>


              </tr>
            ))}
          </tbody>
        </table>
      </div>


      {/* ================= MOBILE VIEW ================= */}
<div className="md:hidden space-y-4">
  {rows.map((r, i) => (
    <div key={i} className="border rounded-lg p-4 shadow-sm bg-gray-50 text-sm">
      
      <div className="font-semibold text-lg mb-2">{r.name}</div>

      <div className="text-gray-600 mb-1">
        <strong>Email:</strong> {r.email}
      </div>

      <div className="text-gray-600 mb-1">
        <strong>Phone:</strong> {r.phone}
      </div>

      <div className="mb-1">
        <strong>Account:</strong>{" "}
        <span className="text-green-600">
          {r.is_student ? "✔" : "—"}
        </span>
      </div>

      <div>
        <strong>Payment:</strong>
        <div className="mt-1">
          {r.selected_other_coordinator ? (
            <span className="text-red-600 text-xs font-medium">
              Choosed Another Coordinator
            </span>

          ) : r.is_paid ? (
            <span className="text-green-700 text-xs font-semibold">
              ✅ Amount Credited
            </span>

          ) : r.payout_status === "pending" ? (
            <span className="text-orange-600 text-xs font-medium">
              ⏳ Payout Requested
            </span>

          ) : r.selected_this_coordinator && r.courses?.length > 0 ? (
            r.courses.map((course, index) => (
              <div key={index} className="mt-2">
                <div className="text-indigo-600 font-medium">
                  {course.course_title}
                </div>
                <div className="text-gray-500 text-xs">
                  ₹{course.amount_paid}
                </div>
              </div>
            ))
          ) : r.is_student ? (
            <span className="text-gray-400 text-xs">
              Account Created (Not Enrolled)
            </span>
          ) : (
            <span className="text-gray-400 text-xs">
              Not Registered
            </span>
          )}
        </div>
      </div>

    </div>
  ))}
</div>

    </div>
  );
}

export default CoordinatorHome;
