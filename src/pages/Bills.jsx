import { useEffect, useState } from "react";
import api from "../services/api";

export default function Bills() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/student/enrollments/")
      .then((res) => {
        setRecords(res.data);
      })
      .catch(() => {
        setError("Unable to load payment records");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="p-6 text-gray-500">Loading payments…</p>;
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">
          Payments & Bills
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Your payment history
        </p>
      </div>

      {records.length === 0 ? (
        <div className="bg-white border rounded-xl p-6 text-gray-500">
          No payment records found.
        </div>
      ) : (
        <div className="bg-white border rounded-xl shadow-sm overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-6 py-4 text-left">Course</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-left">Payment Date</th>
                <th className="px-6 py-4 text-left">Method</th>
                <th className="px-6 py-4 text-left">Amount</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {records.map((item, i) => (
                <tr key={i}>
                  <td className="px-6 py-4 font-medium">
                    {item.course_title}
                  </td>

                  <td className="px-6 py-4">
                    <StatusBadge status={item.status} />
                  </td>

                  <td className="px-6 py-4">
                    {item.payment_date || "—"}
                  </td>

                  <td className="px-6 py-4 capitalize">
                    {item.payment_method}
                  </td>

                  <td className="px-6 py-4">
                    ₹{item.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    captured: "bg-green-100 text-green-700",
    created: "bg-yellow-100 text-yellow-700",
    failed: "bg-red-100 text-red-700",
    cancelled: "bg-gray-200 text-gray-700",
  };

  return (
    <span
      className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
        map[status] || "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}
