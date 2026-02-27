import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

export default function AdminDashboard() {
  const [models, setModels] = useState([]);
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const [modelsRes, usersRes] = await Promise.all([
          api.get("/admin/models/summary/"),
          api.get("/admin/users/"),
        ]);
        setModels(modelsRes.data || []);
        setUsers(usersRes.data || []);
        const coursesRes = await api.get("/courses/");
        setCourses(coursesRes.data || []);
      } catch (err) {
        setError(err?.response?.data?.error || "Failed to load admin dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const roleCounts = useMemo(() => {
    const base = { admin: 0, seo: 0, coordinator: 0, student: 0 };
    users.forEach((u) => {
      if (base[u.role] !== undefined) base[u.role] += 1;
    });
    return base;
  }, [users]);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-slate-600">Admin-only overview of users and backend models.</p>
          </div>
          <div className="flex gap-2">
            <Link
              to="/"
              className="rounded-lg bg-slate-800 px-4 py-2 font-semibold text-white hover:bg-slate-700"
            >
              Back
            </Link>
            <Link
              to="/admin/users"
              className="rounded-lg bg-[#681EAB] px-4 py-2 font-semibold text-white hover:bg-[#5a1995]"
            >
              Manage Users
            </Link>
          </div>
        </div>

        {error ? (
          <div className="rounded border border-red-300 bg-red-50 px-3 py-2 text-red-700">{error}</div>
        ) : null}

        <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">Admins</p>
            <p className="text-2xl font-bold text-slate-900">{roleCounts.admin}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">SEO</p>
            <p className="text-2xl font-bold text-slate-900">{roleCounts.seo}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">Coordinators</p>
            <p className="text-2xl font-bold text-slate-900">{roleCounts.coordinator}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="text-xs uppercase tracking-wide text-slate-500">Students</p>
            <p className="text-2xl font-bold text-slate-900">{roleCounts.student}</p>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">Course Video Upload</h2>
            <Link
              to="/videoupload"
              className="rounded-lg bg-slate-700 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Open Upload Page
            </Link>
          </div>
          {loading ? (
            <p className="text-slate-500">Loading courses...</p>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="flex items-center justify-between rounded-lg border border-slate-200 p-3"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{course.title}</p>
                    <p className="text-xs text-slate-500">Course ID: {course.id}</p>
                  </div>
                  <Link
                    to={`/videoupload?courseId=${course.id}`}
                    className="rounded-lg bg-[#681EAB] px-3 py-2 text-sm font-semibold text-white hover:bg-[#5a1995]"
                  >
                    Upload Video
                  </Link>
                </div>
              ))}
              {!courses.length ? (
                <p className="text-slate-500">No courses found.</p>
              ) : null}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-3 text-xl font-semibold text-slate-900">All API Models</h2>
          {loading ? (
            <p className="text-slate-500">Loading model summary...</p>
          ) : (
            <div className="max-h-[560px] overflow-auto rounded border border-slate-200">
              <table className="min-w-full text-sm">
                <thead className="sticky top-0 bg-slate-50">
                  <tr>
                    <th className="border-b px-3 py-2 text-left">Model</th>
                    <th className="border-b px-3 py-2 text-left">Table</th>
                    <th className="border-b px-3 py-2 text-left">Rows</th>
                    <th className="border-b px-3 py-2 text-left">Fields</th>
                  </tr>
                </thead>
                <tbody>
                  {models.map((row) => (
                    <tr key={row.model}>
                      <td className="border-b px-3 py-2 font-medium">{row.model}</td>
                      <td className="border-b px-3 py-2">{row.db_table}</td>
                      <td className="border-b px-3 py-2">{row.count}</td>
                      <td className="border-b px-3 py-2">{(row.fields || []).join(", ")}</td>
                    </tr>
                  ))}
                  {!models.length ? (
                    <tr>
                      <td className="px-3 py-3 text-slate-500" colSpan={4}>
                        No models found.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
