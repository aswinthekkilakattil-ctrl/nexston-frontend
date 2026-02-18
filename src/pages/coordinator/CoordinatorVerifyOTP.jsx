import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const API = import.meta.env.VITE_API_BASE;

function CoordinatorVerifyOTP() {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
  const res = await fetch(`${API}/coordinator/forgot-password/verify/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      otp,
      password,
      confirm_password: confirmPassword,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    Swal.fire({
      icon: "error",
      title: "Reset Failed",
      text: data.message || "Something went wrong",
      confirmButtonColor: "#6366F1",
    });
  } else {
    await Swal.fire({
      icon: "success",
      title: "Success 🎉",
      text: "Password reset successful",
      confirmButtonColor: "#6366F1",
    });

    navigate("/coordinator/login");
  }

} catch (error) {
  Swal.fire({
    icon: "error",
    title: "Server Error",
    text: "Please try again later.",
    confirmButtonColor: "#6366F1",
  });
} finally {
  setLoading(false);
}

  };

  const handleResend = async () => {
    await fetch(`${API}/coordinator/forgot-password/resend/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    alert("OTP resent");
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">
          Verify OTP & Reset Password
        </h2>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <input
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
          className="w-full px-4 py-3 border rounded-lg"
        />

        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full px-4 py-3 border rounded-lg"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          className="w-full px-4 py-3 border rounded-lg"
        />

        <button
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg"
        >
          {loading ? "Processing..." : "Reset Password"}
        </button>

        <button
          type="button"
          onClick={handleResend}
          className="text-sm text-indigo-600 w-full"
        >
          Resend OTP
        </button>
      </form>
    </section>
  );
}

export default CoordinatorVerifyOTP;
