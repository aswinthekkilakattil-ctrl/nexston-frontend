
import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

function ShippingPolicy() {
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
          Shipping Policy
        </h1>

        <p className="text-gray-700">
          Nexston Corporations does not ship any physical products.
        </p>

        <p className="text-gray-700 mt-4">
          All services, training materials, and deliverables are provided digitally
          via email, dashboard access, or online platforms.
        </p>
      </div>
    </div>
  );
}

export default ShippingPolicy;
