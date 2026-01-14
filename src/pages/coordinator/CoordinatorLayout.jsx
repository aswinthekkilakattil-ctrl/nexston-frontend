import { Link, Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";

function CoordinatorLayout() {
  const navigate = useNavigate();

  useEffect(() => {
  const token = localStorage.getItem("auth_token"); // FIXED
  if (!token) {
    navigate("/coordinator/login");
  }
}, [navigate]);


  return (
    <div className="min-h-screen flex bg-gray-100">
      <aside className="w-64 bg-white shadow-lg p-4">
        <h2 className="text-xl font-bold mb-6">Coordinator</h2>
        <nav className="space-y-2">
          <Link to="/coordinator/dashboard" className="block p-2 rounded hover:bg-indigo-100">
            Dashboard
          </Link>
          <Link to="/coordinator/profile" className="block p-2 rounded hover:bg-indigo-100">
            Profile
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default CoordinatorLayout;
