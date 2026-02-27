import { useRef, useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Hls from "hls.js";
import Plyr from "plyr";
import "plyr/dist/plyr.css";
import api from "../services/api";

/* -----------------------------
   Mobile detection
----------------------------- */
const isMobile = () =>
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

export default function VideoPlayer() {
  const { courseId, videoId } = useParams();
  const navigate = useNavigate();

  const videoRef = useRef(null);
  const hlsRef = useRef(null);
  const plyrRef = useRef(null);

  const lastSentRef = useRef(0);
  const hasSeekedRef = useRef(false);

  const [videoUrl, setVideoUrl] = useState(null);
  const [videoMeta, setVideoMeta] = useState(null);
  const [lastPosition, setLastPosition] = useState(0);
  const [isCurrentVideoCompleted, setIsCurrentVideoCompleted] = useState(false);
  const [moduleItems, setModuleItems] = useState([]);

  /* 🔹 Mobile quality UI state */
  const [qualities, setQualities] = useState([]);
  const [currentQuality, setCurrentQuality] = useState("Auto");
  const [showQualityMenu, setShowQualityMenu] = useState(false);
  const durationSavedRef = useRef(false);

  useEffect(() => {
    // Reset player-local state when route video changes so section updates without hard reload.
    setVideoUrl(null);
    setVideoMeta(null);
    setLastPosition(0);
    setIsCurrentVideoCompleted(false);
    setQualities([]);
    setCurrentQuality("Auto");
    setShowQualityMenu(false);
    hasSeekedRef.current = false;
    lastSentRef.current = 0;
    durationSavedRef.current = false;
  }, [courseId, videoId]);


  /* -----------------------------
     1️⃣ Fetch video URL
  ----------------------------- */
  useEffect(() => {
    api
      .get(`/courses/${courseId}/videos/${videoId}/`)
      .then((res) => {
        setVideoUrl(res.data.video_url);
        setVideoMeta(res.data);
      });
  }, [courseId, videoId]);

  /* -----------------------------
     2️⃣ Fetch last progress
  ----------------------------- */
  useEffect(() => {
    api
      .get(`/courses/${courseId}/videos/${videoId}/progress/`)
      .then((res) => {
        if (res.data.last_position) {
          setLastPosition(res.data.last_position);
        }
        setIsCurrentVideoCompleted(Boolean(res.data.is_completed));
      });
  }, [courseId, videoId]);

  useEffect(() => {
    api
      .get(`/courses/${courseId}/module-progress/`)
      .then((res) => {
        setModuleItems(res.data?.modules || []);
      })
      .catch(() => {
        setModuleItems([]);
      });
  }, [courseId, videoId]);

  /* -----------------------------
     3️⃣ Setup HLS + Plyr
  ----------------------------- */
  useEffect(() => {
    if (!videoUrl || !videoRef.current) return;

    const video = videoRef.current;

    plyrRef.current?.destroy();
    hlsRef.current?.destroy();

    const controlsDesktop = [
      "play",
      "progress",
      "current-time",
      "mute",
      "volume",
      "captions",
      "settings",
      "fullscreen",
    ];

    const controlsMobile = [
      "play",
      "progress",
      "current-time",
      "captions",
      "settings",
      "fullscreen",
    ];


    const plyrOptions = {
  controls: isMobile() ? controlsMobile : controlsDesktop,
  settings: ["quality", "captions", "speed"],
  speed: {
    selected: 1,
    options: [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2],
  },
  clickToPlay: true,
  seekTime: isMobile() ? 10 : 0,
  captions: { active: true, update: true },
};


    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        capLevelToPlayerSize: true,
      });

      hls.loadSource(videoUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        const qs = hls.levels.map((l, i) => ({
          index: i,
          height: l.height,
          label: `${l.height}p`,
        }));

        setQualities([{ index: -1, label: "Auto" }, ...qs]);

        plyrOptions.quality = {
          default: qs[qs.length - 1]?.height,
          options: qs.map((q) => q.height),
          forced: true,
          onChange: (q) => {
            const level = hls.levels.findIndex((l) => l.height === q);
            hls.currentLevel = level;
          },
        };

        plyrRef.current = new Plyr(video, plyrOptions);
      });

      hls.on(Hls.Events.LEVEL_SWITCHED, (_, data) => {
        if (data.level === -1) {
          setCurrentQuality("Auto");
        } else {
          const h = hls.levels[data.level]?.height;
          setCurrentQuality(h ? `${h}p` : "Auto");
        }
      });

      hlsRef.current = hls;
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = videoUrl;
      plyrRef.current = new Plyr(video, plyrOptions);
    }

    return () => {
      plyrRef.current?.destroy();
      hlsRef.current?.destroy();
    };
  }, [videoUrl]);

  /* -----------------------------
     4️⃣ Resume playback (SAFE)
  ----------------------------- */
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !lastPosition) return;

    const seek = () => {
      if (!hasSeekedRef.current && video.duration) {
        video.currentTime = lastPosition;
        hasSeekedRef.current = true;
      }
    };

    video.addEventListener("loadedmetadata", seek);
    return () => video.removeEventListener("loadedmetadata", seek);
  }, [lastPosition]);

  /* -----------------------------
     5️⃣ Save progress (INTERVAL)
  ----------------------------- */
  /* -----------------------------
   Save progress + ensure duration
----------------------------- */
const sendProgress = (force = false) => {
  const video = videoRef.current;
  if (!video || !video.duration) return;

  const currentTime = Math.floor(video.currentTime);
  const duration = Math.floor(video.duration);

  // ⏱ Throttle progress updates
  if (!force && currentTime - lastSentRef.current < 1) return;
  lastSentRef.current = currentTime;

  // ✅ Fallback: save duration if not saved yet
  if (!durationSavedRef.current && duration > 0) {
    durationSavedRef.current = true;

    console.log("Sending duration:", {
      courseId,
      videoId,
      duration
    });

    api.post(
      `/courses/${courseId}/videos/${videoId}/duration/`,
      { duration }
    )
    .then(() => {
      console.log("Duration saved successfully");
    })
    .catch((err) => {
      console.error("Duration save failed:", err.response?.data || err.message);
      durationSavedRef.current = false; // retry later if failed
    });
  }

  // ✅ Always update progress
  console.log("Sending progress:", {
    courseId,
    videoId,
    current_time: currentTime
  });

  api.post(
    `/courses/${courseId}/videos/${videoId}/progress/`,
    {
      current_time: currentTime,
    }
  )
  .then((res) => {
    console.log("Progress saved:", res.data);
    setIsCurrentVideoCompleted(Boolean(res.data.is_completed));
  })
  .catch((err) => {
    console.error("Progress save failed:", err.response?.data || err.message);
  });
};



  const saveDurationOnce = () => {
  const video = videoRef.current;
  if (!video || !video.duration) return;
  if (durationSavedRef.current) return;

  durationSavedRef.current = true;

  api.post(
    `/courses/${courseId}/videos/${videoId}/duration/`,
    {
      duration: Math.floor(video.duration),
    }
  ).catch(() => {
    // silent fail (do not block playback)
  });
};

  /* ⏱ Progress sync every 1 second */
  useEffect(() => {
    const interval = setInterval(() => {
      sendProgress(false);
    }, 1000);

    return () => clearInterval(interval);
  }, [courseId, videoId]);

  /* -----------------------------
     UI
  ----------------------------- */
  const currentVideoIdNum = Number(videoId);
  const currentModule = moduleItems.find(
    (m) => m.item_type === "video" && m.video_id === currentVideoIdNum
  );
  const nextVideos = currentModule
    ? moduleItems
        .filter(
          (m) =>
            m.item_type === "video" &&
            m.video_id &&
            m.order > currentModule.order
        )
        .sort((a, b) => a.order - b.order)
    : [];
  const immediateNextVideoId = nextVideos[0]?.video_id || null;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6">
      <div className="mx-auto max-w-6xl">
        <Link
          to={`/course/${courseId}`}
          className="mb-4 inline-block text-sm font-medium text-indigo-600"
        >
          ← Back to Course
        </Link>

        <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
            Course Video
          </p>
          <h1 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
            {videoMeta?.title || "Video Lesson"}
          </h1>
          {/* {videoMeta?.description ? (
            <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600 sm:text-base">
              {videoMeta.description}
            </p>
          ) : null} */}
        </div>

        <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
          <video
  key={`${courseId}-${videoId}`}
  ref={videoRef}
  playsInline
  preload="metadata"
  crossOrigin="anonymous"
  onLoadedMetadata={() => {
    if (!durationSavedRef.current && videoRef.current?.duration) {
      durationSavedRef.current = true;
      api.post(
        `/courses/${courseId}/videos/${videoId}/duration/`,
        { duration: Math.floor(videoRef.current.duration) }
      ).catch(() => {
        durationSavedRef.current = false;
      });
    }
  }}
  onPause={() => sendProgress(true)}
  onEnded={() => sendProgress(true)}
  className="w-full h-full"
>


            {videoUrl && (
              <track
                kind="subtitles"
                label="English"
                srcLang="en"
                src={videoUrl.replace("master.m3u8", "VideoProject.vtt")}
                default
              />
            )}
          </video>

          {/* 🔹 Mobile Quality Button */}
          {isMobile() && qualities.length > 0 && (
            <>
              <button
                onClick={() => setShowQualityMenu(true)}
                className="absolute bottom-16 right-4 z-20
                           rounded-full bg-black/70 px-4 py-1.5
                           text-xs font-medium text-white backdrop-blur"
              >
                {currentQuality}
              </button>

              {showQualityMenu && (
                <div className="absolute inset-0 z-30 bg-black/40">
                  <div className="absolute bottom-0 w-full rounded-t-2xl bg-white p-4">
                    <p className="mb-3 text-sm font-semibold">Video Quality</p>

                    {qualities.map((q) => (
                      <button
                        key={q.label}
                        onClick={() => {
                          hlsRef.current.currentLevel = q.index;
                          setCurrentQuality(q.label);
                          setShowQualityMenu(false);
                        }}
                        className={`mb-2 w-full rounded-lg px-4 py-2 text-left text-sm
                          ${
                            currentQuality === q.label
                              ? "bg-indigo-600 text-white"
                              : "bg-gray-100"
                          }`}
                      >
                        {q.label}
                      </button>
                    ))}

                    <button
                      onClick={() => setShowQualityMenu(false)}
                      className="mt-2 w-full text-center text-sm text-gray-500"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="mt-4 rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-4 shadow-sm sm:p-6">
          <div className="mb-3 flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-500" />
            <h3 className="text-base font-bold text-slate-900 sm:text-lg">About This Video</h3>
          </div>

          {videoMeta?.description?.trim() ? (
            <div
              className="text-sm leading-7 text-slate-700 sm:text-base
                         [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6
                         [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-6
                         [&_li]:mb-1 [&_p]:mb-3"
              dangerouslySetInnerHTML={{ __html: videoMeta.description }}
            />
          ) : (
            <p className="text-sm leading-6 text-slate-500 sm:text-base">
              No description added for this video yet.
            </p>
          )}
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Up Next</h2>
            {!isCurrentVideoCompleted ? (
              <span className="text-xs font-medium text-amber-600">
                Complete this video 90% to unlock
              </span>
            ) : null}
          </div>

          {nextVideos.length ? (
            <div className="space-y-3">
              {nextVideos.map((item) => (
                (() => {
                  const isImmediateNext = item.video_id === immediateNextVideoId;
                  const canAccess = isCurrentVideoCompleted && isImmediateNext;
                  return (
                <button
                  key={item.video_id}
                  type="button"
                  onClick={() => {
                    if (!canAccess) return;
                    navigate(`/courses/${courseId}/video/${item.video_id}`);
                  }}
                  disabled={!canAccess}
                  className={`w-full rounded-lg border p-3 text-left transition ${
                    canAccess
                      ? "border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50"
                      : "cursor-not-allowed border-slate-200 bg-slate-100 opacity-70"
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Module {item.order}
                  </p>
                  <p className="text-sm font-semibold text-slate-900 sm:text-base">
                    {item.title}
                  </p>
                  {!canAccess ? (
                    <p className="mt-1 text-xs text-slate-500">
                      {isCurrentVideoCompleted
                        ? "Complete previous suggested video first"
                        : "Unlocks after current video reaches 90%"}
                    </p>
                  ) : null}
                </button>
                  );
                })()
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">No next videos in this course.</p>
          )}
        </div>
      </div>
    </div>
  );
}
