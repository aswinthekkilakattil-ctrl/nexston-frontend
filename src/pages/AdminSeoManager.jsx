import { useEffect, useMemo, useState } from "react";
import api from "../services/api";

const emptyForm = {
  route_key: "",
  meta_title: "",
  meta_description: "",
  meta_keywords: "",
  og_title: "",
  og_description: "",
  og_image: "",
  canonical_url: "",
  robots: "index,follow",
  is_active: true,
};

function MetaForm({ value, onChange, onSubmit, submitLabel, showRouteKey = true }) {
  const field = (name, type = "text") => (
    <input
      type={type}
      value={value[name] ?? ""}
      onChange={(e) =>
        onChange((prev) => ({
          ...prev,
          [name]: type === "checkbox" ? e.target.checked : e.target.value,
        }))
      }
      className="w-full rounded-lg border border-slate-300 px-3 py-2"
    />
  );

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      {showRouteKey && (
        <div>
          <label className="text-sm font-medium">Route key</label>
          {field("route_key")}
        </div>
      )}
      <div>
        <label className="text-sm font-medium">Meta title</label>
        {field("meta_title")}
      </div>
      <div>
        <label className="text-sm font-medium">Meta description</label>
        <textarea
          value={value.meta_description ?? ""}
          onChange={(e) =>
            onChange((prev) => ({ ...prev, meta_description: e.target.value }))
          }
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
          rows={3}
        />
      </div>
      <div>
        <label className="text-sm font-medium">Meta keywords</label>
        {field("meta_keywords")}
      </div>
      <div>
        <label className="text-sm font-medium">OG title</label>
        {field("og_title")}
      </div>
      <div>
        <label className="text-sm font-medium">OG description</label>
        <textarea
          value={value.og_description ?? ""}
          onChange={(e) =>
            onChange((prev) => ({ ...prev, og_description: e.target.value }))
          }
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
          rows={3}
        />
      </div>
      <div>
        <label className="text-sm font-medium">OG image URL</label>
        {field("og_image")}
      </div>
      <div>
        <label className="text-sm font-medium">Canonical URL</label>
        {field("canonical_url")}
      </div>
      <div>
        <label className="text-sm font-medium">Robots</label>
        {field("robots")}
      </div>
      <label className="inline-flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={!!value.is_active}
          onChange={(e) =>
            onChange((prev) => ({ ...prev, is_active: e.target.checked }))
          }
        />
        Is active
      </label>
      <div>
        <button
          type="submit"
          className="rounded-lg px-4 py-2.5 font-semibold text-white bg-[#681EAB] hover:bg-[#5a1995]"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

export default function AdminSeoManager() {
  const [pages, setPages] = useState([]);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [pageForm, setPageForm] = useState(emptyForm);
  const [editingPageId, setEditingPageId] = useState(null);

  const pagePayload = useMemo(() => {
    const p = { ...pageForm };
    return p;
  }, [pageForm]);

  const loadPages = async () => {
    const res = await api.get("/admin/seo/pages/");
    setPages(res.data || []);
  };

  useEffect(() => {
    loadPages().catch(() => setError("Failed to load SEO pages"));
  }, []);

  const handleSavePage = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");
    setLoading(true);
    try {
      if (editingPageId) {
        await api.patch(`/admin/seo/pages/${editingPageId}/`, pagePayload);
        setMsg("Page SEO updated");
      } else {
        await api.post("/admin/seo/pages/", pagePayload);
        setMsg("Page SEO created");
      }
      setPageForm(emptyForm);
      setEditingPageId(null);
      await loadPages();
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to save page SEO");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditingPageId(item.id);
    setPageForm({ ...emptyForm, ...item });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this SEO page record?")) return;
    try {
      await api.delete(`/admin/seo/pages/${id}/`);
      await loadPages();
      setMsg("Page SEO deleted");
    } catch {
      setError("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">SEO Manager</h1>
        <p className="text-slate-600 mb-6">Manage static and dynamic SEO from React admin.</p>

        {msg && <div className="mb-4 rounded border border-green-300 bg-green-50 px-3 py-2 text-green-700">{msg}</div>}
        {error && <div className="mb-4 rounded border border-red-300 bg-red-50 px-3 py-2 text-red-700">{error}</div>}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Static Page SEO</h2>
            <MetaForm
              value={pageForm}
              onChange={setPageForm}
              onSubmit={handleSavePage}
              submitLabel={loading ? "Saving..." : editingPageId ? "Update" : "Create"}
            />
          </section>

          <section className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Saved Static Routes</h2>
            <div className="space-y-2 max-h-[560px] overflow-auto">
              {pages.map((item) => (
                <div key={item.id} className="border border-slate-200 rounded-lg p-3">
                  <p className="font-semibold text-slate-900">{item.route_key}</p>
                  <p className="text-sm text-slate-600">{item.meta_title}</p>
                  <div className="mt-2 flex gap-2">
                    <button onClick={() => handleEdit(item)} className="px-3 py-1.5 text-sm rounded bg-slate-800 text-white">Edit</button>
                    <button onClick={() => handleDelete(item.id)} className="px-3 py-1.5 text-sm rounded bg-red-600 text-white">Delete</button>
                  </div>
                </div>
              ))}
              {pages.length === 0 && <p className="text-slate-500">No records yet.</p>}
            </div>
          </section>
        </div>

      </div>
    </div>
  );
}
