import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
const API = import.meta.env.VITE_API_BASE;

function CoordinatorLogin() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const res = await fetch(`${API}/coordinator/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, phone, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Invalid login");
      return;
    }

    // Save token
    localStorage.setItem("auth_token", data.token);
    localStorage.setItem("coord_user", JSON.stringify(data.user));

    // Redirect to dashboard root
    navigate("/coordinator/dashboard");


  } catch {
    setError("Server error");
  } finally {
    setLoading(false);
  }
};


  return (
    <form onSubmit={handleLogin} className="max-w-md mx-auto p-6 space-y-3 shadow-xl rounded-xl bg-white">
      <h2 className="text-2xl font-bold text-center">Coordinator Login</h2>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <input
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
        className="input"
      />

      <input
        value={phone}
        onChange={e => setPhone(e.target.value)}
        placeholder="Phone"
        className="input"
      />

      <input
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        placeholder="Password"
        className="input"
      />

      <button
        disabled={loading}
        className="bg-indigo-600 text-white px-4 py-2 rounded w-full"
      >
        {loading ? "Logging in..." : "Login"}
      </button>

      <p className="text-center text-sm">
        Don’t have an account?{" "}
        <Link to="/coordinator/signup" className="text-indigo-600 font-medium">
          Create Account
        </Link>
      </p>
    </form>
  );
}

export default CoordinatorLogin;
