import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../contexts/AuthContext";

export default function AdminVideoUploadPage() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [searchParams] = useSearchParams();
  const preselectedCourseId = searchParams.get("courseId") || "";

  const [courses, setCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState(preselectedCourseId);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("");
  const [jobId, setJobId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completionHandled, setCompletionHandled] = useState(false);
  const [jobProgress, setJobProgress] = useState({
    upload_progress: 0,
    subtitle_progress: 0,
    hls_progress: 0,
    cloudflare_progress: 0,
    phase: "",
    status: "",
    message: "",
  });

  useEffect(() => {
    if (loading) return;

    const access = sessionStorage.getItem("access");
    if (!access || user?.role !== "admin") {
      navigate("/admin/login", { replace: true });
      return;
    }

    const loadCourses = async () => {
      setCoursesLoading(true);
      try {
        const res = await api.get("/admin-courses/");
        setCourses(res.data || []);
      } catch (err) {
        if (err?.response?.status === 401 || err?.response?.status === 403) {
          navigate("/admin/login", { replace: true });
          return;
        }
        setStatus("Failed to load courses.");
      } finally {
        setCoursesLoading(false);
      }
    };

    loadCourses();
  }, [loading, user, navigate]);

  useEffect(() => {
    if (!jobId) return undefined;

    const timer = setInterval(async () => {
      try {
        const res = await api.get(`/admin-videos/upload-progress/${jobId}/`);
        setJobProgress(res.data || {});

        if (res.data?.status === "completed") {
          setStatus("All stages completed successfully.");
          setIsSubmitting(false);
          clearInterval(timer);
          if (!completionHandled) {
            setCompletionHandled(true);
            window.alert("All stages completed successfully.");
            window.location.reload();
            return;
          }
          if (preselectedCourseId) {
            setSelectedCourse(preselectedCourseId);
          } else {
            setSelectedCourse("");
          }
        } else if (res.data?.status === "failed") {
          setStatus(res.data?.error || res.data?.message || "Processing failed.");
          setIsSubmitting(false);
          clearInterval(timer);
        } else {
          setStatus(res.data?.message || "Processing...");
        }
      } catch (err) {
        setStatus(err?.response?.data?.error || "Failed to fetch processing progress.");
        clearInterval(timer);
      }
    }, 1200);

    return () => clearInterval(timer);
  }, [jobId, preselectedCourseId]);

  const handleUpload = async (e) => {
    e.preventDefault();
    setStatus("");
    setProgress(0);
    setJobId("");
    setIsSubmitting(true);
    setCompletionHandled(false);
    setJobProgress({
      upload_progress: 0,
      subtitle_progress: 0,
      hls_progress: 0,
      cloudflare_progress: 0,
      phase: "",
      status: "",
      message: "",
    });

    const fd = new FormData();
    fd.append("file", e.target.video.files[0]);
    fd.append("course_id", selectedCourse);
    fd.append("title", e.target.title.value);
    fd.append("description", e.target.description.value || "");

    try {
      setStatus("Uploading...");
      const res = await api.post("/admin-videos/upload-zip/", fd, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (evt) => {
          if (!evt.total) return;
          setProgress(Math.round((evt.loaded / evt.total) * 100));
        },
      });
      setJobId(res.data?.job_id || "");
      setStatus("Upload completed. Background processing started...");
      e.target.reset();
    } catch (err) {
      if (err?.response?.status === 401 || err?.response?.status === 403) {
        navigate("/admin/login", { replace: true });
        return;
      }
      setIsSubmitting(false);
      setStatus(err?.response?.data?.error || "Upload failed.");
    }
  };

  const formLocked =
    isSubmitting ||
    (jobId && jobProgress.status !== "completed" && jobProgress.status !== "failed");

  if (loading || coursesLoading) {
    return (
      <div className="mx-auto mt-16 max-w-xl rounded-lg border border-slate-200 bg-white p-6 text-slate-600">
        Loading admin upload page...
      </div>
    );
  }

  return (
    <div className="mx-auto mt-10 w-full max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">Upload Video</h2>
        <Link
          to="/admin"
          className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700"
        >
          Back to Dashboard
        </Link>
      </div>

      <form onSubmit={handleUpload} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Title</label>
          <input
            name="title"
            placeholder="Video title"
            required
            disabled={formLocked}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Description</label>
          <textarea
            name="description"
            placeholder="Optional description"
            disabled={formLocked}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Course</label>
          <select
            name="course"
            required
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            disabled={formLocked}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          >
            <option value="">Select course</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Video File</label>
          <input
            type="file"
            name="video"
            accept="video/*,.mp4,.mov,.mkv,.m4v,.webm"
            required
            disabled={formLocked}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </div>

        {progress > 0 ? <progress className="w-full" value={progress} max="100" /> : null}
        {progress > 0 ? (
          <p className="text-xs text-slate-600">Video upload: {progress}%</p>
        ) : null}

        {jobId ? (
          <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div>
              <p className="text-xs font-medium text-slate-700">Subtitle generation: {jobProgress.subtitle_progress || 0}%</p>
              <progress className="w-full" value={jobProgress.subtitle_progress || 0} max="100" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-700">HLS conversion: {jobProgress.hls_progress || 0}%</p>
              <progress className="w-full" value={jobProgress.hls_progress || 0} max="100" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-700">Cloudflare upload: {jobProgress.cloudflare_progress || 0}%</p>
              <progress className="w-full" value={jobProgress.cloudflare_progress || 0} max="100" />
            </div>
            <p className="text-xs text-slate-500">Current phase: {jobProgress.phase || "-"}</p>
          </div>
        ) : null}

        {status ? <p className="text-sm text-slate-700">{status}</p> : null}

        <button
          disabled={formLocked}
          className="w-full rounded-lg bg-[#681EAB] px-4 py-2.5 font-semibold text-white hover:bg-[#5a1995] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {formLocked ? "Processing..." : "Upload"}
        </button>
      </form>
    </div>
  );
}
