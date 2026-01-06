
import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

function PrivacyPolicy() {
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
          Privacy Policy
        </h1>

        <p className="text-gray-700 mb-4">
          At <strong>Nexston Corporations</strong>, we respect your privacy and are
          committed to protecting the personal information you share with us.
        </p>

        <h2 className="text-xl font-bold mt-6 mb-2">Information We Collect</h2>
        <p className="text-gray-700">
          We may collect your name, email address, phone number, and payment
          details when you register or make payments on our platform.
        </p>

        <h2 className="text-xl font-bold mt-6 mb-2">Payments</h2>
        <p className="text-gray-700">
          Payments are securely processed through Razorpay. We do not store card,
          UPI, or banking details on our servers.
        </p>

        <h2 className="text-xl font-bold mt-6 mb-2">Data Protection</h2>
        <p className="text-gray-700">
          We use reasonable security measures to protect your personal data from
          unauthorized access.
        </p>

        <h2 className="text-xl font-bold mt-6 mb-2">Contact</h2>
        <p className="text-gray-700">
          Email: support@nexston.com
        </p>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
