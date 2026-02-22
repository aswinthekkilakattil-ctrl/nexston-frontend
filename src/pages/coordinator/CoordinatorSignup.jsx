import { useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";

const API = import.meta.env.VITE_API_BASE;

function CoordinatorSignup() {
  const [photoError, setPhotoError] = useState("");

  const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const [otp, setOtp] = useState("");
const [otpSent, setOtpSent] = useState(false);
const [otpVerified, setOtpVerified] = useState(false);
const [otpLoading, setOtpLoading] = useState(false);
const [otpError, setOtpError] = useState("");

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

  if (name === "photo" && files && files[0]) {
    const file = files[0];

    // Allowed types
    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
      setPhotoError("Only JPEG and PNG images are allowed");
      setPhotoPreview(null);
      setForm(prev => ({ ...prev, photo: null }));
      return;
    }

    // Optional: Size check (2MB)
    if (file.size > 2 * 1024 * 1024) {
      setPhotoError("Image must be under 2MB");
      setPhotoPreview(null);
      setForm(prev => ({ ...prev, photo: null }));
      return;
    }

    // If valid
    setPhotoError("");
    setPhotoPreview(URL.createObjectURL(file));
    setForm(prev => ({ ...prev, photo: file }));
    return;
  }

  setForm({ ...form, [name]: files ? files[0] : value });
};

const handleClearPhoto = () => {
  setPhotoPreview(null);
  setPhotoError("");

  setForm(prev => ({
    ...prev,
    photo: null,
  }));

  if (fileInputRef.current) {
    fileInputRef.current.value = "";
  }
};

const handleSendOTP = async () => {
  if (!form.email) {
    setOtpError("Enter email first");
    return;
  }

  setOtpLoading(true);
  setOtpError("");

  try {
    const res = await fetch(`${API}/auth/send-otp/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.email }),
    });

    const data = await res.json();

    if (!res.ok) {
      setOtpError(data.error || "Failed to send OTP");
      return;
    }

    setOtpSent(true);
  } catch {
    setOtpError("Server error");
  } finally {
    setOtpLoading(false);
  }
};


const handleVerifyOTP = async () => {
  if (!otp) {
    setOtpError("Enter OTP");
    return;
  }

  setOtpLoading(true);
  setOtpError("");

  try {
    const res = await fetch(`${API}/auth/verify-otp/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.email,
        otp: otp,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setOtpError(data.error || "Invalid OTP");
      return;
    }

    setOtpVerified(true);
    setOtpError("");
  } catch {
    setOtpError("Server error");
  } finally {
    setOtpLoading(false);
  }
};



  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!otpVerified) {
  setError("Please verify your email before creating account");
  return;
}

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
<section className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-6">
      <form
        onSubmit={handleSubmit}
className="w-full max-w-lg md:max-w-2xl bg-white rounded-2xl shadow-xl p-6 sm:p-8 space-y-6"      >
        {/* Header */}
        
        <div className="text-center space-y-1">
          <h2 className="text-3xl font-bold text-gray-900">
            Coordinator Signup
          </h2>
          <p className="text-sm text-gray-500">
            Create your coordinator account
          </p>
        </div>
        <div className="bg-blue-50 border border-blue-200 text-blue-700 text-sm p-3 rounded-lg">
  <strong>Step 1:</strong> Verify your email address.<br />
  <strong>Step 2:</strong> After verification, complete the registration form.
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
          <div className="space-y-2">

  {/* Send OTP Button */}
  {!otpSent && (
    <button
      type="button"
      onClick={handleSendOTP}
      disabled={otpLoading}
      className="text-sm bg-indigo-600 text-white px-3 py-1 rounded"
    >
      {otpLoading ? "Sending..." : "Send OTP"}
    </button>
  )}

  {/* OTP Input */}
  {otpSent && !otpVerified && (
<div className="flex flex-col sm:flex-row gap-2">
        <input
        type="text"
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        className="flex-1 px-3 py-2 border rounded-lg"
      />

      <button
        type="button"
        onClick={handleVerifyOTP}
        disabled={otpLoading}
        className="bg-green-600 text-white px-3 py-2 rounded"
      >
        Verify
      </button>
    </div>
  )}

  {/* Success Message */}
  {otpVerified && (
    <p className="text-green-600 text-sm">
      Email verified ✓
    </p>
  )}

  {/* OTP Error */}
  {otpError && (
    <p className="text-red-600 text-sm">
      {otpError}
    </p>
  )}
</div>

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
  accept="image/jpeg, image/png"
  required
  className="w-full text-sm"
/>

{photoError && (
  <p className="text-red-600 text-sm mt-1">
    {photoError}
  </p>
)}

  {/* Preview */}
  {photoPreview && (
    <div className="mt-3 relative w-32">
      <img
        src={photoPreview}
        alt="Preview"
        className="w-32 h-32 object-cover rounded-lg border"
      />
      {/* Submit Error */}
{error && (
  <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-2 rounded-md text-center">
    {error}
  </div>
)}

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
  disabled={
  loading ||
  !otpVerified ||
  form.password !== form.confirm_password
}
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
