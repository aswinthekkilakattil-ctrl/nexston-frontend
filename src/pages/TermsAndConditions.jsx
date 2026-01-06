import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

function TermsAndConditions() {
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
          Terms & Conditions
        </h1>

        <p className="text-gray-700 mb-4">
          By accessing or using Nexston Corporations services, you agree to comply
          with these terms.
        </p>

        <h2 className="text-xl font-bold mt-6 mb-2">Services</h2>
        <p className="text-gray-700">
          We provide digital services including training programs, internships,
          and software-related solutions.
        </p>

        <h2 className="text-xl font-bold mt-6 mb-2">Payments</h2>
        <p className="text-gray-700">
          All payments are handled securely via Razorpay. Users must ensure the
          accuracy of payment details.
        </p>

        <h2 className="text-xl font-bold mt-6 mb-2">
          Limitation of Liability
        </h2>
        <p className="text-gray-700">
          Nexston Corporations shall not be liable for indirect or incidental
          damages arising from service usage.
        </p>

      </div>
    </div>
  );
}

export default TermsAndConditions;
