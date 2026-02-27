import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import TreeView from "../components/TreeView";
import "./CourseDetail.css"
import loadingImg from "../assets/loading.png";
import defaultThumb from "../assets/default-thumb.jpeg";
import Swal from "sweetalert2";
import { useAuth } from "../contexts/AuthContext";


// ------------------------------
// Format description
// ------------------------------
function formatDescription(text) {
  if (!text) return "";

  let formatted = text;

  // Convert H1 (# Title)
  formatted = formatted.replace(/^# (.*)$/gm, "<h1>$1</h1>");

  // Convert H2 (## Subtitle)
  formatted = formatted.replace(/^## (.*)$/gm, "<h2>$1</h2>");

  // Convert bullet points (- item)
  formatted = formatted.replace(/^- (.*)$/gm, "<li>$1</li>");

  // Wrap consecutive <li> into <ul>
  formatted = formatted.replace(
    /(<li>.*<\/li>)/gs,
    "<ul>$1</ul>"
  );

  // Line breaks
  formatted = formatted.replace(/\n/g, "<br>");

  return formatted;
}

export default function CourseDetail() {
  const { user } = useAuth();

  const { id } = useParams();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const API_BASE = import.meta.env.VITE_API_BASE;

  



  const [course, setCourse] = useState(null);
  const [modules, setModules] = useState([]);
  const [attemptedTests, setAttemptedTests] = useState({});
  const [loading, setLoading] = useState(true);

    const [openModuleId, setOpenModuleId] = useState(null);

  const [fileContent, setFileContent] = useState(null);

  const [openGithub, setOpenGithub] = useState(false);
  const [githubLink, setGithubLink] = useState("");
  const [savedGithubLink, setSavedGithubLink] = useState(null);
  const [moduleProgress, setModuleProgress] = useState([]);
const [modulesLoading, setModulesLoading] = useState(false);
const [pendingRequests, setPendingRequests] = useState(0);
const [videoMeta, setVideoMeta] = useState({});
const [videoProgress, setVideoProgress] = useState({});
const [treeByVideo, setTreeByVideo] = useState({});
const [attachmentLoading, setAttachmentLoading] = useState({});
const [fileContentLoading, setFileContentLoading] = useState({});
const [testStatusMap, setTestStatusMap] = useState({});
const [paying, setPaying] = useState(false);
const [coordinators, setCoordinators] = useState([]);
const [selectedCoordinator, setSelectedCoordinator] = useState(null);


















const fetchContents = async () => {
  try {
    setModulesLoading(true);
    const res = await api.get(`/courses/${id}/modules/`);
    setModules(res.data);
  } finally {
    setModulesLoading(false);
  }
};
const fetchCoordinators = async () => {
  const res = await api.get("/coordinators/list/");
  setCoordinators(res.data);
};
useEffect(() => {
  fetchCoordinators();
}, []);

useEffect(() => {
  // 🚫 Not logged in
  if (!user) {
    navigate("/auth/signup");
    return;
  }

  // 🚫 Coordinator trying to access student course
  if (user.role === "coordinator") {
    navigate("/coordinator");
    return;
  }

}, [user, navigate]);


  // ------------------------------
  // Load module progress
  // ------------------------------
  useEffect(() => {
    if (course?.is_enrolled) {
      fetchModuleProgress();
            fetchVideoProgress();

    }
  }, [course?.is_enrolled]);
  // ------------------------------
  // Progress calculation
  // ------------------------------
  const getProgressPercent = (module) => {
    if (module.item_type !== "video") {
      return module.is_completed ? 100 : 0;
    }

    const progress = videoProgress[module.video_id];
    if (!progress || !progress.duration) return 0;

    return Math.min(
      Math.round((progress.watched_seconds / progress.duration) * 100),
      100
    );
  };

  // ------------------------------
  // Load Razorpay script ONCE
  // ------------------------------
  useEffect(() => {
    if (window.Razorpay) return;

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    // script.onload = () => console.log("✅ Razorpay loaded");
    document.body.appendChild(script);
  }, []);

  // ------------------------------
  // ENROLL + PAYMENT
  // ------------------------------
  const handleEnrollNow = async () => {
  if (paying) return;

  try {
    // 1️⃣ Fetch coordinators
    const coordRes = await api.get("/coordinators/list/");
    const coords = coordRes.data;

    const inputOptions = { none: "No Coordinator" };
    coords.forEach(c => {
      inputOptions[c.id] = `${c.coordinator_id} - ${c.full_name}`;
    });

    // 2️⃣ Show popup
    const { value: coordinatorId } = await Swal.fire({
      title: "Select Coordinator",
      input: "select",
      inputOptions,
      inputPlaceholder: "Choose coordinator",
      showCancelButton: true,
      confirmButtonText: "Continue to Payment",
    });

    if (coordinatorId === undefined) return; // cancelled

    const selectedCoordinator = coordinatorId === "none" ? null : coordinatorId;

    setPaying(true);

    if (!window.Razorpay) {
      await Swal.fire({
        icon: "error",
        title: "Razorpay not loaded",
        text: "Please refresh the page and try again.",
      });
      return;
    }

    // 3️⃣ Create order with coordinator
    const res = await api.post("/payment/create-order/", {
      course_id: id,
      coordinator_id: selectedCoordinator,
    });

    const { order_id, amount, currency, key_id } = res.data;

    // 4️⃣ Razorpay options
    const options = {
      key: key_id,
      amount,
      currency,
      name: "Course App",
      description: course.title,
      order_id,

      handler: async (response) => {
        try {
          await api.post("/payment/verify/", {
            course_id: id,
            coordinator_id: selectedCoordinator,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });

          await fetchCourse();
          await fetchModules();

          await Swal.fire({
            icon: "success",
            title: "Enrollment successful",
            text: "Coordinator assigned and payment completed.",
            confirmButtonText: "OK",
          });
        } catch (err) {
          await Swal.fire({
            icon: "error",
            title: "Payment verification failed",
            text:
              err?.response?.data?.error ||
              "Your payment could not be verified. Amount will be refunded if deducted.",
          });
        }
      },

      modal: {
        ondismiss: async () => {
          await Swal.fire({
            icon: "info",
            title: "Payment cancelled",
            text: "You cancelled the payment. No amount was deducted.",
          });
        },
      },

      theme: { color: "#4f46e5" },
    };

    const rzp = new window.Razorpay(options);

    rzp.on("payment.failed", async (resp) => {
      const err = resp.error || {};

      await Swal.fire({
        icon: "error",
        title: "Payment failed",
        html: `
          <div style="text-align:left">
            <b>Reason:</b> ${err.description || "Transaction failed"}<br/>
            <b>Code:</b> ${err.code || "N/A"}<br/>
            <b>Source:</b> ${err.source || "N/A"}
          </div>
        `,
      });
    });

    rzp.open();
  } catch (err) {
    await Swal.fire({
      icon: "error",
      title: "Payment error",
      text:
        err?.response?.data?.error ||
        err.message ||
        "Something went wrong. Please try again.",
    });
  } finally {
    setPaying(false);
  }
};


  // ------------------------------
  // Fetch video progress
  // ------------------------------
  const fetchVideoProgress = async () => {
    const res = await api.get(`/courses/${id}/all-videos/progress/`);
    const map = {};
    res.data.forEach((v) => {
      map[v.video_id] = v;
    });
    setVideoProgress(map);
  };


  // ------------------------------
  // Module progress
  // ------------------------------
  const fetchModuleProgress = async () => {
    try {
      const res = await api.get(`/courses/${id}/module-progress/`);
      setModuleProgress(res.data.modules || []);
    } catch {
      setModuleProgress([]);
    }
  };

  // ------------------------------
  // MODULE TOGGLE
  // ------------------------------
  const toggleModule = (moduleId, unlocked) => {
    if (!unlocked) return;
    setOpenModuleId(openModuleId === moduleId ? null : moduleId);
    setFileContent(null);
  };

  // ------------------------------
  // INITIAL LOAD
  // ------------------------------
  useEffect(() => {
    fetchCourse();
    fetchGithubStatus();
  }, [id]);

  useEffect(() => {
    if (course) fetchModules();
  }, [course]);

  const fetchCourse = async () => {
    try {
      const res = await api.get(`/courses/${id}/`);
      setCourse(res.data);
    } finally {
      setLoading(false);
    }
  };

  const fetchModules = async () => {
    const res = await api.get(`/courses/${id}/modules/`);
    const payload = res.data;
    setModules(Array.isArray(payload) ? payload : payload?.modules || []);
  };

  // ------------------------------
  // TEST ATTEMPTS
  // ------------------------------
  useEffect(() => {
  if (!moduleProgress.length) return;

  const map = {};

  Promise.all(
    moduleProgress
      .filter((item) => item.item_type === "test" && item.test_id)
      .map((item) => {
        return api
          .get(`/courses/${id}/tests/${item.test_id}/status/`)
          .then((res) => {
            map[item.test_id] = res.data;
          })
          .catch(() => {
            map[item.test_id] = {
              attempted: false,
              passed: false,
            };
          });
      })
  ).then(() => {
    setTestStatusMap(map);
  });
}, [moduleProgress, id]);




  // ------------------------------
  // START TEST
  // ------------------------------
const handleStartTest = (testId) => {
  const status = testStatusMap[testId];

  // ❌ block only if PASSED
  if (status?.passed) return;

  navigate(`/courses/${id}/tests/${testId}`);
};


  // ------------------------------
  // GITHUB STATUS
  // ------------------------------
  const fetchGithubStatus = async () => {
    try {
      const res = await api.get(`/certificate/github-link/${id}/`);
      setSavedGithubLink(res.data.github_link || null);
    } catch {
      setSavedGithubLink(null);
    }
  };

  const submitGithubLink = async () => {
  if (savedGithubLink || isSubmitting) return;

  

  const link = githubLink.trim();

  // ❌ Empty check
  if (!link) {
    alert("Github link is required");
    return;
  }

  // ✅ GitHub repo format validation
const githubRepoPattern =
  /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?$/;


  if (!githubRepoPattern.test(link)) {
  Swal.fire({
    icon: "error",
    title: "Invalid GitHub Link",
    text: "Please enter a valid GitHub repository URL (e.g. https://github.com/username/repository-name).",
    confirmButtonText: "OK",
  });
  return; // ❌ STOP submission
}

try {
  setIsSubmitting(true); // 🔒 lock button

  await api.post(`/certificate/github-link/${id}/`, {
    github_link: link,
  });

  setSavedGithubLink(link);
  setGithubLink("");
} catch (err) {
  alert("Failed to submit Github link");
} finally {
  setIsSubmitting(false); // 🔓 unlock after response
}
};


  // ------------------------------
  // ATTACHMENTS
  // ------------------------------
const loadAttachmentTree = async (videoId, videoCourseId = id) => {
  try {
    setAttachmentLoading(prev => ({ ...prev, [videoId]: true }));

    const res = await api.get(
      `/courses/${videoCourseId}/videos/${videoId}/attachment-tree/`
    );

    setTreeByVideo(prev => ({
      ...prev,
      [videoId]: res.data.tree
    }));
  } finally {
    setAttachmentLoading(prev => ({ ...prev, [videoId]: false }));
  }
  };



  const loadFileContent = async (videoId, filePath, videoCourseId = id) => {
    try {
      setFileContentLoading((prev) => ({ ...prev, [videoId]: true }));
      const res = await api.get(
        `/courses/${videoCourseId}/videos/${videoId}/attachment-content/${filePath}/`
      );
      setFileContent(res.data.content);
    } finally {
      setFileContentLoading((prev) => ({ ...prev, [videoId]: false }));
    }
  };









  // ------------------------------
// OVERALL COURSE PROGRESS
// ------------------------------
const totalModules = moduleProgress.length;

const completedModules = moduleProgress.filter(
  (m) => m.is_completed
).length;

const overallProgress =
  totalModules > 0
    ? Math.round((completedModules / totalModules) * 100)
    : 0;


if (loading || (course?.is_enrolled && modulesLoading)) {
  return (


    <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
      <img
        src={loadingImg}
        alt="Loading"
        className="w-48 opacity-90 animate-pulse"
      />
    </div>

    
  );
}
  // ------------------------------
  // RULES
  // ------------------------------
  const courseModuleItems = course?.is_enrolled ? moduleProgress : modules;

  const githubUnlocked =
    Boolean(course?.is_enrolled) &&
    moduleProgress.length > 0 &&
    moduleProgress.every((m) => m.is_completed);

  const courseCompleted = Boolean(savedGithubLink);
  const hasCourseTests = modules.some(
    (item) => item.item_type === "test" && item.test_id
  );


  
  // ------------------------------
  // UI
  // ------------------------------
  return (
    
  <div className="course-detail-page min-h-screen bg-slate-50 py-10">
    <div className="flex items-center mb-6">
  <button
    onClick={() => navigate(-1)}
    className="inline-flex items-center gap-2 
               px-3 py-1.5 rounded-md
               text-sm font-medium text-slate-600
               hover:bg-slate-100 hover:text-indigo-600
               transition"
  >
    ← Back
  </button>
</div>


    

    <div className="course-detail-container max-w-7xl mx-auto px-6 space-y-10">

      {/* ================= HERO ================= */}
      <div className="course-detail-hero bg-white border rounded-2xl shadow-sm p-8 flex flex-col lg:flex-row justify-between gap-8">

        <div className="space-y-4 max-w-3xl">
          

          <h1 className="text-4xl font-bold text-slate-900">
            {course.title}
          </h1>

          <div
            className="course-detail-description prose prose-slate max-w-none"
            dangerouslySetInnerHTML={{
              __html: course.description,

            }}
          />
        </div>

        <div className="course-detail-action-panel bg-slate-50 border rounded-xl p-6 w-full lg:w-80 flex flex-col justify-between">

  {/* -------- PRICE (only if NOT enrolled) -------- */}
  {!course.is_enrolled && (
    <div className="text-center">
      <p className="text-sm text-slate-500 mb-1">Course Fee</p>
      <p className="text-3xl font-bold text-indigo-600">
        ₹{course.price}
      </p>
    </div>
  )}

  {/* -------- ACTIONS -------- */}
   <div className="mt-6 space-y-3">
      {!course.is_enrolled ? (
        <button
          onClick={handleEnrollNow}
          disabled={paying}
          className={`w-full py-3 rounded-lg font-medium transition
            ${
              paying
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }
          `}
        >
          {paying ? "Processing..." : "Enroll Now"}
        </button>
      ) : hasCourseTests ? (
        <Link
          to={`/courses/${id}/tests/history`}
          className="block text-center border border-indigo-600
                     text-indigo-600 py-2.5 rounded-lg font-medium
                     hover:bg-indigo-50 transition"
        >
          View Test History
        </Link>
      ) : null}
    </div>

</div>

      </div>
      {/* ===== PREMIUM OVERALL COURSE PROGRESS ===== */}
{course.is_enrolled && (
  <div className="course-detail-progress mt-6 rounded-xl border border-slate-200 bg-white/70 backdrop-blur-sm p-4 shadow-sm">

    {/* Header */}
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-2">
        <span className="inline-flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
        <span className="text-sm font-semibold text-slate-700">
          Course Progress
        </span>
      </div>

      <span className="text-sm font-bold text-slate-800">
        {overallProgress}%
      </span>
    </div>

    {/* Progress Track */}
    <div className="relative h-3 w-full overflow-hidden rounded-full bg-gradient-to-r from-slate-200 to-slate-100 shadow-inner">

      {/* Progress Fill */}
      <div
        className={`absolute left-0 top-0 h-full rounded-full transition-all duration-700 ease-out
          ${
            overallProgress === 100
              ? "bg-gradient-to-r from-emerald-500 to-emerald-600"
              : "bg-gradient-to-r from-indigo-500 via-indigo-600 to-indigo-700"
          }
        `}
        style={{ width: `${overallProgress}%` }}
      />

      {/* Subtle Shine */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.35),transparent)] opacity-40" />
    </div>

    {/* Status */}
    <div className="mt-2 flex items-center gap-2 text-xs">
      {overallProgress === 100 ? (
        <span className="inline-flex items-center gap-1 font-medium text-emerald-600">
          ✔ Course completed
        </span>
      ) : (
        <span className="text-slate-500">
          Keep going — you're making great progress 🚀
        </span>
      )}
    </div>

  </div>
)}


      {/* ================= COURSE CONTENT ================= */}
      <div className="course-detail-content bg-white border rounded-2xl shadow-sm p-8">
  <h2 className="text-2xl font-bold text-slate-900 mb-6">
    Course Content
  </h2>

  <div className="space-y-4">
    {courseModuleItems.map((item) => {
      const isItemUnlocked = Boolean(course.is_enrolled && item.is_unlocked);
      const itemVideoCourseId = id;

      return (
        <div
          key={item.module_id || item.id}
          className={`module-item p-4 ${
            isItemUnlocked ? "" : "module-locked"
          }`}
          onClick={() =>
            toggleModule(item.module_id || item.id, isItemUnlocked)
          }
        >
          {/* ---------- Header ---------- */}
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <span>
                {item.item_type === "video" ? "🎬" : "📝"}
              </span>
              {item.title}
            </h3>

            <span className="text-slate-500">
              {!isItemUnlocked
                ? "🔒"
                : openModuleId === (item.module_id || item.id)
                ? "▲"
                : "▼"}
            </span>
          </div>

          {/* ---------- Expanded Content ---------- */}
          {openModuleId === (item.module_id || item.id) && isItemUnlocked && (
            <div
              className="mt-4 pl-4 border-l border-slate-200 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              {item.item_type === "video" ? (
                <>
                  <div className="bg-slate-50 p-4 rounded-lg">
      <div className="flex flex-col md:flex-row gap-6 items-start">

        {/* 🔹 Video Thumbnail */}
        <Link
          to={`/courses/${itemVideoCourseId}/video/${item.video_id || item.item_id}`}
          onClick={(e) => e.stopPropagation()}
          className="shrink-0"
        >
          <img
            src={defaultThumb}
            alt="Video thumbnail"
            className="w-48 rounded-lg border hover:shadow-md transition"
          />
        </Link>

        {/* 🔹 Description */}
        {item.description && (
          <div
            className="text-slate-600 flex-1 [&_ul]:list-disc [&_ul]:pl-6"
            dangerouslySetInnerHTML={{ __html: item.description }}
          />
        )}

      </div>
    </div>

                                    <br />

                                    {/* ---------- Attachments Button ---------- */}
                                    {videoProgress[item.video_id] ? (
                    videoProgress[item.video_id].has_attachment ? (
                      attachmentLoading[item.video_id] ? (
                        <span className="flex items-center gap-2 text-sm text-indigo-500">
                          <span className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                          Loading files…
                        </span>
                      ) : (
                        <div className="flex gap-4">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              loadAttachmentTree(item.video_id, itemVideoCourseId);
                            }}
                            className="text-sm font-medium text-indigo-600 hover:text-indigo-800 underline"
                          >
                            View Code Files
                          </button>

                          <button
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(
                        `/api/courses/${itemVideoCourseId}/videos/${item.video_id}/attachment-download/`,
                        "_blank"
                      );
                    }}
                    className="
                      inline-flex items-center gap-2
                      px-3 py-1.5
                      rounded-md
                      border border-slate-300
                      text-slate-700 text-sm font-medium
                      hover:bg-slate-100
                      transition
                    "
                  >
                    ⬇️ Download
                  </button>



      </div>
    )
  ) : (
    <span className="text-sm text-slate-400 italic"></span>
  )
) : (
  <span className="text-sm text-slate-400 italic">Checking files…</span>
)}





                  {/* ---------- Tree View ---------- */}
                  {treeByVideo[item.video_id] && (
                    <TreeView
  tree={treeByVideo[item.video_id]}
  onSelect={(fp) => {
    loadFileContent(item.video_id, fp, itemVideoCourseId);
  }}
/>

                  )}

                  {fileContentLoading[item.video_id] && (
                    <span className="flex items-center gap-2 text-sm text-indigo-500">
                      <span className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                      Loading file...
                    </span>
                  )}

                  {/* ---------- Code Viewer ---------- */}
                  {fileContent && (
                    <pre className="code-viewer p-4 overflow-auto">
                      {fileContent}
                    </pre>
                  )}
                </>
              ) : (
                /* ---------- Test Button ---------- */
                <button
                  disabled={testStatusMap[item.test_id]?.passed}
                  onClick={() => handleStartTest(item.test_id)}
                  className={`px-5 py-2 rounded-lg text-white font-medium transition ${
                    testStatusMap[item.test_id]?.passed
                      ? "bg-slate-400 cursor-not-allowed"
                      : testStatusMap[item.test_id]?.attempted
                      ? "bg-amber-600 hover:bg-amber-700"
                      : "bg-emerald-600 hover:bg-emerald-700"
                  }`}
                >
  {testStatusMap[item.test_id]?.passed
    ? "Test Attempted"
    : testStatusMap[item.test_id]?.attempted
    ? "Retest Needed"
    : "Start Test"}
</button>


              )}
            </div>
          )}
        </div>
      );
    })}
  </div>
</div>

      {/* ================= GITHUB SUBMISSION ================= */}
      {course.is_enrolled && (
      <div
  className={`course-detail-github border rounded-2xl shadow-sm p-6 transition ${
    githubUnlocked
      ? "bg-white"
      : "bg-slate-100 opacity-80"
  }`}
>
  <div className="flex items-center justify-between mb-3">
    <h3 className="text-xl font-semibold">
      Github Project Submission
    </h3>

    {!githubUnlocked && (
      <span className="text-lg" title="Complete all modules to unlock">
        🔒
      </span>
    )}
  </div>

  {!githubUnlocked ? (
  /* 🔒 LOCKED STATE */
  <div className="text-sm text-slate-500 flex items-center gap-2">
    <span>Complete all course modules to unlock submission</span>
  </div>
) : (
  <>
    {/* ❌ HIDE INPUT COMPLETELY AFTER SUBMISSION */}
    {!courseCompleted && (
      <input
        value={githubLink}
        onChange={(e) => setGithubLink(e.target.value)}
        className="w-full border rounded-lg p-3 mb-3"
        placeholder="Paste your Github repository link"
      />
    )}

    <button
      onClick={submitGithubLink}
      disabled={courseCompleted || isSubmitting}
      className={`course-detail-submit-btn relative px-6 py-3 rounded-lg text-white font-medium
        flex items-center justify-center gap-2
        transition-all duration-300
        ${
          courseCompleted
            ? "bg-emerald-600 cursor-default"
            : isSubmitting
            ? "bg-[#8f4cc9] cursor-not-allowed"
            : "bg-[#681EAB] hover:bg-[#5a1995]"
        }`}
    >
      {/* ⏳ Loading */}
      {isSubmitting && !courseCompleted && (
        <>
          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span>Submitting…</span>
        </>
      )}

      {/* ✅ Submitted */}
      {courseCompleted && (
        <span className="flex items-center gap-2">
          <span className="text-lg">✔</span>
          Submitted
        </span>
      )}

      {/* 🚀 Default */}
      {!isSubmitting && !courseCompleted && (
        <span>Submit Github Link</span>
      )}
    </button>
  </>
)}

</div>
      )}
      {/* ================= COMPLETION ================= */}
      {courseCompleted && (
        <div className="course-detail-completion bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center">
          <h3 className="text-2xl font-bold text-emerald-700 mb-3">
            🎉 Course completed successfully. Your certificate will be issued 6 weeks after enrollment. You will be notified via email.
          </h3>
          <Link
            to="/my-certificates"
            className="inline-block bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium"
          >
            View My Certificates
          </Link>
        </div>
      )}

    </div>
  </div>
);
}

