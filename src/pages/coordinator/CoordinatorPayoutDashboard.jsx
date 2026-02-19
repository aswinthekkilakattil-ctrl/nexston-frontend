import { useEffect, useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_BASE;

function CoordinatorPayoutDashboard() {
  const { user, loading, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        navigate("/login");
      } else if (user.role !== "coordinator") {
        navigate("/");
      }
    }
  }, [loading, isAuthenticated, user, navigate]);

  const fetchDashboard = async () => {
    try {
      const access = sessionStorage.getItem("access");

const res = await fetch(`${API}/coordinator/payout-dashboard/`, {
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${access}`,
  },
});


      const result = await res.json();

      if (!res.ok) {
        setError(result.error || "Failed to load data");
        return;
      }

      setData(result);
    } catch {
      setError("Server error");
    }
  };

  useEffect(() => {
    if (user && user.role === "coordinator") {
      fetchDashboard();
    }
  }, [user]);

  if (loading || !data) return <div className="p-6">Loading...</div>;

  return (
  <div className="p-4 md:p-6 bg-white rounded-xl shadow-lg">
    <h2 className="text-xl md:text-2xl font-bold mb-6">
      Payout Dashboard
    </h2>

    {error && <p className="text-red-600 mb-4">{error}</p>}

    {/* ================= STATS SECTION ================= */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 text-sm">

      <div className="p-4 border rounded-lg shadow-sm">
        <p>Total Valid Paid Students</p>
        <p className="text-xl font-semibold mt-1">
          {data.total_valid_paid_students}
        </p>
      </div>

      <div className="p-4 border rounded-lg shadow-sm">
        <p>Approved Students</p>
        <p className="text-green-600 text-xl font-semibold mt-1">
          {data.students_approved_payout}
        </p>
      </div>

      <div className="p-4 border rounded-lg shadow-sm">
        <p>Pending Students</p>
        <p className="text-yellow-600 text-xl font-semibold mt-1">
          {data.students_requested_payout}
        </p>
      </div>

      <div className="p-4 border rounded-lg shadow-sm">
        <p>Allowed For Request</p>
        <p className="text-blue-600 text-xl font-semibold mt-1">
          {data.students_allowed_for_request}
        </p>
      </div>

      <div className="p-4 border rounded-lg shadow-sm">
        <p>Approved Amount</p>
        <p className="text-green-700 text-xl font-semibold mt-1">
          ₹{data.approved_amount_collected}
        </p>
      </div>

      <div className="p-4 border rounded-lg shadow-sm">
        <p>Pending Amount</p>
        <p className="text-orange-600 text-xl font-semibold mt-1">
          ₹{data.pending_amount}
        </p>
      </div>

    </div>

    {/* ================= SUMMARY SECTION ================= */}
    <div className="mt-6 p-4 border rounded-lg bg-gray-50 text-sm">
      <p>Slab Price: ₹{data.slab_price_per_student}</p>
      <p>Expected Request Amount: ₹{data.expected_request_amount}</p>
      <p className="mt-2 font-medium">{data.eligibility_status}</p>

      <button
        onClick={() => navigate("/coordinator/request-payout")}
        className="mt-4 w-full sm:w-auto bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
      >
        Request Payout
      </button>
    </div>
  </div>
);

}

export default CoordinatorPayoutDashboard;
