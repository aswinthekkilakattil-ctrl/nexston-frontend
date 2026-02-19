import { useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";

const API = import.meta.env.VITE_API_BASE;

function CoordinatorSignup() {

  const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);


  const [photoPreview, setPhotoPreview] = useState(null);
const fileInputRef = useRef(null);

  const navigate = useNavigate();
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    confirm_password: "",
    phone: "",
    address: "",
    college_name: "",
    photo: null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: files ? files[0] : value });



  if (name === "photo" && files && files[0]) {
    setPhotoPreview(URL.createObjectURL(files[0]));
  }
  };

const handleClearPhoto = () => {
  setPhotoPreview(null);

  setForm(prev => ({
    ...prev,
    photo: null,
  }));

  if (fileInputRef.current) {
    fileInputRef.current.value = "";
  }
};



  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirm_password) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    const fd = new FormData();
    Object.keys(form).forEach(key => fd.append(key, form[key]));

    try {
      const res = await fetch(`${API}/coordinator/signup/`, {
        method: "POST",
        body: fd,
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }

      navigate("/coordinator/login");
    } catch {
      setError("Server error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8 space-y-5"
      >
        {/* Header */}
        <div className="text-center space-y-1">
          <h2 className="text-3xl font-bold text-gray-900">
            Coordinator Signup
          </h2>
          <p className="text-sm text-gray-500">
            Create your coordinator account
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-2 rounded-md">
            {error}
          </div>
        )}

        {/* Inputs */}
        <div className="space-y-3">
          <input
            name="full_name"
            placeholder="Full Name"
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <input
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

  {/* Password */}
  <div className="relative">
    <input
      type={showPassword ? "text" : "password"}
      name="password"
      placeholder="Password"
      onChange={handleChange}
      required
      className="w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
    />

    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      required
      className="absolute inset-y-0 right-3 flex items-center text-gray-500"
    >
      {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
    </button>
  </div>

  {/* Confirm Password */}
  <div className="relative">
    <input
      type={showConfirmPassword ? "text" : "password"}
      name="confirm_password"
      placeholder="Confirm Password"
      onChange={handleChange}
      required
      className="w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
    />

    <button
      type="button"
      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
      className="absolute inset-y-0 right-3 flex items-center text-gray-500"
    >
      {showConfirmPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
    </button>
  </div>

</div>


          <input
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <input
            name="college_name"
            placeholder="College Name"
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <textarea
            name="address"
            placeholder="Coordinator Address"
            rows="3"
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
          />

          <div>
  <label className="block text-sm font-medium text-gray-600 mb-1">
    Profile Photo
  </label>

  <input
    type="file"
    name="photo"
    ref={fileInputRef}
    onChange={handleChange}
    required
    className="w-full text-sm"
  />

  {/* Preview */}
  {photoPreview && (
    <div className="mt-3 relative w-32">
      <img
        src={photoPreview}
        alt="Preview"
        className="w-32 h-32 object-cover rounded-lg border"
      />

      <button
        type="button"
        onClick={handleClearPhoto}
        className="absolute top-1 right-1 bg-red-600 text-white text-xs px-2 py-1 rounded"
      >
        Clear
      </button>
    </div>
  )}
</div>  
        </div>

        {/* Button */}
        <button
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition disabled:opacity-40"
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            to="/coordinator/login"
            className="text-indigo-600 font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </section>
  );
}

export default CoordinatorSignup;
