import { useRef, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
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

  const videoRef = useRef(null);
  const hlsRef = useRef(null);
  const plyrRef = useRef(null);

  const lastSentRef = useRef(0);
  const hasSeekedRef = useRef(false);

  const [videoUrl, setVideoUrl] = useState(null);
  const [lastPosition, setLastPosition] = useState(0);

  /* 🔹 Mobile quality UI state */
  const [qualities, setQualities] = useState([]);
  const [currentQuality, setCurrentQuality] = useState("Auto");
  const [showQualityMenu, setShowQualityMenu] = useState(false);
  const durationSavedRef = useRef(false);


  /* -----------------------------
     1️⃣ Fetch video URL
  ----------------------------- */
  useEffect(() => {
    api
      .get(`/courses/${courseId}/videos/${videoId}/`)
      .then((res) => setVideoUrl(res.data.video_url));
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
  if (!force && currentTime - lastSentRef.current < 5) return;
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

  /* ⏱ Progress sync every 5 seconds */
  useEffect(() => {
    const interval = setInterval(() => {
      sendProgress(false);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  /* -----------------------------
     UI
  ----------------------------- */
  return (
    <div className="min-h-screen bg-white px-4 py-6">
      <Link
        to={`/course/${courseId}`}
        className="mb-4 inline-block text-sm text-indigo-600"
      >
        ← Back
      </Link>

      <div className="mx-auto max-w-6xl w-full md:w-3/4">
        <div className="relative aspect-video bg-black rounded-xl overflow-hidden">
          <video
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
      </div>
    </div>
  );
}
