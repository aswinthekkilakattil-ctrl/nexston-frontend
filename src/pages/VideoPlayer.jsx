import { useRef, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Hls from "hls.js";
import api from "../services/api";

export default function VideoPlayer() {
  const { courseId, videoId } = useParams();

  const videoRef = useRef(null);
  const hlsRef = useRef(null);
  const lastSentRef = useRef(0);
  const hasSeekedRef = useRef(false); // 👈 IMPORTANT

  const [videoUrl, setVideoUrl] = useState(null);
  const [buffering, setBuffering] = useState(true);
  const [lastPosition, setLastPosition] = useState(0);

  const [levels, setLevels] = useState([]);
  const [currentLevel, setCurrentLevel] = useState(-1);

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
     3️⃣ Setup Player (NO SEEK HERE)
  ----------------------------- */
  useEffect(() => {
    if (!videoUrl || !videoRef.current) return;

    const video = videoRef.current;
    setBuffering(true);
    hasSeekedRef.current = false;

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    /* -------- DESKTOP (hls.js) -------- */
    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        startLevel: 0,
        capLevelToPlayerSize: true,
      });

      hls.loadSource(videoUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        setLevels(hls.levels);
      });

      hls.on(Hls.Events.LEVEL_SWITCHED, (_, data) => {
        setCurrentLevel(data.level);
      });

      hls.on(Hls.Events.FRAG_BUFFERED, () => {
        setBuffering(false);
      });

      hls.on(Hls.Events.ERROR, (_, data) => {
        console.error("HLS ERROR:", data);
      });

      hlsRef.current = hls;
    }

    /* -------- MOBILE SAFARI / ANDROID -------- */
    else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = videoUrl;

      video.addEventListener("playing", () => {
        setBuffering(false);
      });

      video.addEventListener("waiting", () => {
        setBuffering(true);
      });
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [videoUrl]);

  /* -----------------------------
     4️⃣ SEEK ONLY AFTER USER PRESSES PLAY
     (THIS FIXES MOBILE)
  ----------------------------- */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onFirstPlay = () => {
      if (!hasSeekedRef.current && lastPosition > 0) {
        video.currentTime = lastPosition;
        hasSeekedRef.current = true;
      }
    };

    video.addEventListener("play", onFirstPlay);

    return () => {
      video.removeEventListener("play", onFirstPlay);
    };
  }, [lastPosition]);

  /* -----------------------------
     5️⃣ Change quality
  ----------------------------- */
  const changeQuality = (level) => {
    if (!hlsRef.current) return;
    hlsRef.current.currentLevel = level;
    setCurrentLevel(level);
  };

  /* -----------------------------
     6️⃣ Send progress
  ----------------------------- */
  const sendProgress = (force = false) => {
    if (!videoRef.current) return;

    const currentTime = Math.floor(videoRef.current.currentTime);
    if (!force && currentTime - lastSentRef.current < 5) return;

    lastSentRef.current = currentTime;

    api.post(`/courses/${courseId}/videos/${videoId}/progress/`, {
      current_time: currentTime,
    });
  };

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
          {levels.length > 0 && (
            <div className="absolute top-3 right-3 z-10">
              <select
                value={currentLevel}
                onChange={(e) =>
                  changeQuality(Number(e.target.value))
                }
                className="bg-black/70 text-white text-sm px-3 py-1 rounded"
              >
                <option value={-1}>Auto</option>
                {levels.map((l, i) => (
                  <option key={i} value={i}>
                    {l.height}p
                  </option>
                ))}
              </select>
            </div>
          )}

          {buffering && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-white">
              Loading…
            </div>
          )}

          <video
            ref={videoRef}
            controls
            playsInline
            preload="metadata"
            onLoadedMetadata={() => {
              const d = Math.floor(videoRef.current.duration);
              if (d > 0) {
                api.post(
                  `/courses/${courseId}/videos/${videoId}/duration/`,
                  { duration: d }
                );
              }
            }}
            onTimeUpdate={() => sendProgress(false)}
            onPause={() => sendProgress(true)}
            onEnded={() => sendProgress(true)}
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
