import { useState } from "react";
import api from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import { FiMail, FiLock } from "react-icons/fi";

export default function ForgotPassword() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const sendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const res = await api.post("/forgot-password/", { email });
      setMessage(res.data.message);
      setStep(2);
    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const resendOtp = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await api.post("/forgot-password/resend/", { email });
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || "Resend failed");
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const res = await api.post("/forgot-password/verify/", {
        email,
        otp,
        password,
        confirm_password: confirmPassword,
      });

      setMessage(res.data.message);
      setTimeout(() => navigate("/auth/login"), 1500);
    } catch (err) {
      setMessage(err.response?.data?.message || "Reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-100 px-6 py-10">

      {/* PAGE HEADING */}
      <h1 className="text-3xl md:text-4xl font-extrabold text-center text-indigo-700 mb-6">
        Nexston Internship Portal – Reset Password
      </h1>

      <div className="max-w-5xl w-full bg-white shadow-xl rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* LEFT BANNER */}
        <div className="hidden md:flex flex-col justify-center bg-indigo-600 text-white p-10">
          <h2 className="text-4xl font-bold mb-4">Reset Your Password</h2>
          <p className="text-lg text-indigo-100 leading-relaxed">
            Enter your registered email, verify the OTP,
            and securely reset your password.
          </p>

          <div className="mt-8 space-y-3 text-indigo-100">
            <p>✔ Secure OTP verification</p>
            <p>✔ Fast password recovery</p>
            <p>✔ Protected account access</p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="p-10">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-2">
            Forgot Password
          </h2>

          <p className="text-center text-gray-600 mb-8">
            Remembered your password?{" "}
            <Link
              to="/auth/login"
              className="text-indigo-600 font-semibold hover:underline"
            >
              Sign in
            </Link>
          </p>

          {message && (
            <div className="bg-indigo-100 text-indigo-700 border border-indigo-300 px-4 py-3 rounded mb-4 text-sm">
              {message}
            </div>
          )}

          {/* STEP 1 */}
          {step === 1 && (
            <form className="space-y-5" onSubmit={sendOtp}>
              <div>
                <label className="text-sm font-medium">Registered Email</label>
                <div className="flex items-center border rounded-lg mt-1 px-3">
                  <FiMail className="text-gray-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email"
                    className="w-full p-2 bg-transparent outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-lg font-semibold shadow-lg transition disabled:opacity-50"
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>
            </form>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <form className="space-y-5" onSubmit={resetPassword}>
              <div>
                <label className="text-sm font-medium">OTP</label>
                <div className="flex items-center border rounded-lg mt-1 px-3">
                  <FiLock className="text-gray-500" />
                  <input
                    type="text"
                    required
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="6-digit OTP"
                    className="w-full p-2 bg-transparent outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">New Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border rounded-lg p-2"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Confirm Password</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full border rounded-lg p-2"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-lg font-semibold shadow-lg transition disabled:opacity-50"
              >
                {loading ? "Resetting..." : "Reset Password"}
              </button>

              <div className="text-right">
                <button
                  type="button"
                  onClick={resendOtp}
                  disabled={loading}
                  className="text-sm text-indigo-600 hover:text-indigo-800 hover:underline font-medium"
                >
                  Resend OTP
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
