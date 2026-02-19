import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_BASE;

function CoordinatorPayoutRequest() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleRequest = async () => {
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const access = sessionStorage.getItem("access");

const res = await fetch(`${API}/coordinator/request-payout/`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${access}`,
  },
});

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to request payout");
        return;
      }

      setMessage("Payout request submitted successfully!");
      setTimeout(() => navigate("/coordinator/payout-dashboard"), 1500);

    } catch {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6">Confirm Payout Request</h2>

      {error && <p className="text-red-600">{error}</p>}
      {message && <p className="text-green-600">{message}</p>}

      <button
        onClick={handleRequest}
        disabled={loading}
        className="bg-indigo-600 text-white px-6 py-2 rounded disabled:opacity-40"
      >
        {loading ? "Submitting..." : "Confirm Request"}
      </button>
    </div>
  );
}

export default CoordinatorPayoutRequest;
