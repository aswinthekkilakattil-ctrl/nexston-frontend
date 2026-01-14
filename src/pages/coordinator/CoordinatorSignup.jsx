import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
const API = import.meta.env.VITE_API_BASE;

function CoordinatorSignup() {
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

      // Redirect to login after success
      navigate("/coordinator/login");
    } catch {
      setError("Server error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 space-y-3 shadow-xl rounded-xl bg-white">
      <h2 className="text-2xl font-bold text-center">Coordinator Signup</h2>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <input name="full_name" placeholder="Full Name" onChange={handleChange} className="input" />
      <input name="email" placeholder="Email" onChange={handleChange} className="input" />
      <input type="password" name="password" placeholder="Password" onChange={handleChange} className="input" />
      <input type="password" name="confirm_password" placeholder="Confirm Password" onChange={handleChange} className="input" />
      <input name="phone" placeholder="Phone" onChange={handleChange} className="input" />
      <input name="college_name" placeholder="College" onChange={handleChange} className="input" />
      <textarea name="address" placeholder="Address" onChange={handleChange} className="input" />
      <input type="file" name="photo" onChange={handleChange} />

      <button
        disabled={loading}
        className="bg-indigo-600 text-white px-4 py-2 rounded w-full"
      >
        {loading ? "Creating Account..." : "Create Account"}
      </button>

      <p className="text-center text-sm">
        Already have an account?{" "}
        <Link to="/coordinator/login" className="text-indigo-600 font-medium">
          Login
        </Link>
      </p>
    </form>
  );
}

export default CoordinatorSignup;
