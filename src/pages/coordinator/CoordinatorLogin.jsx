import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { FiEye, FiEyeOff } from "react-icons/fi";

const API = import.meta.env.VITE_API_BASE;

function CoordinatorLogin() {
  const [showPassword, setShowPassword] = useState(false);

  const { setUser } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  // const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { coordinatorLogin } = useAuth();

const handleLogin = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    await coordinatorLogin(email, password);
    navigate("/coordinator");
  } catch (err) {
    setError(
      err.response?.data?.error || "Invalid login"
    );
  } finally {
    setLoading(false);
  }
};


  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8 space-y-5"
      >
        <div className="text-center space-y-1">
          <h2 className="text-3xl font-bold text-gray-900">
            Coordinator Login
          </h2>
          <p className="text-sm text-gray-500">
            Access your coordinator dashboard
          </p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-2 rounded-md">
            {error}
          </div>
        )}

        <div className="space-y-3">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            required
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          {/* <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone Number"
            required
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          /> */}

          <div className="relative">
  <input
    type={showPassword ? "text" : "password"}
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    placeholder="Password"
    required
    className="w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
  />

  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute inset-y-0 right-3 flex items-center text-gray-500"
  >
    {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
  </button>
</div>

        </div>

        <button
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition disabled:opacity-40"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="text-center space-y-2 text-sm">

  <Link
    to="/coordinator/forgot-password"
    className="text-indigo-600 hover:underline"
  >
    Forgot Password?
  </Link>

  <p className="text-gray-600">
    Don’t have an account?{" "}
    <Link
      to="/coordinator/signup"
      className="text-indigo-600 font-medium hover:underline"
    >
      Create Account
    </Link>
  </p>

</div>
      </form>
    </section>
  );
}

export default CoordinatorLogin;
