import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";


function RefundPolicy() {
      const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 px-6 py-12">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        {/* BACK BUTTON */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-800 mb-6"
        >
          <FiArrowLeft />
          Back
        </button>
        <h1 className="text-3xl font-extrabold text-indigo-700 mb-6">
          Cancellation & Refund Policy
        </h1>

        <p className="text-gray-700 mb-4">
          Refunds are applicable only under valid conditions as outlined below.
        </p>

        <h2 className="text-xl font-bold mt-6 mb-2">Eligibility</h2>
        <p className="text-gray-700">
          Refund requests must be raised within 7 days of payment for unused
          services.
        </p>

        <h2 className="text-xl font-bold mt-6 mb-2">Processing Time</h2>
        <p className="text-gray-700">
          Approved refunds will be processed within 7–10 business days to the
          original payment method.
        </p>
      </div>
    </div>
  );
}

export default RefundPolicy;
