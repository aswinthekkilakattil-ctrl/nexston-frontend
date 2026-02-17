import { Link, Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";

function CoordinatorLayout() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== "coordinator") {
        navigate("/coordinator/login");
      }
    }
  }, [user, loading, navigate]);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen flex bg-gray-100">
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default CoordinatorLayout;
