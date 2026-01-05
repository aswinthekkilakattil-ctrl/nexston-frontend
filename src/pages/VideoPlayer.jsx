import { useRef, useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Hls from "hls.js";
import Plyr from "plyr";
import "plyr/dist/plyr.css";
import api from "../services/api";

export default function VideoPlayer() {
  const { courseId, videoId } = useParams();

  const videoRef = useRef(null);
  const hlsRef = useRef(null);
  const plyrRef = useRef(null);

  const lastSentRef = useRef(0);
  const hasSeekedRef = useRef(false);

  const [videoUrl, setVideoUrl] = useState(null);
  const [lastPosition, setLastPosition] = useState(0);

  /* -----------------------------
     1️⃣ Fetch video URL
  ----------------------------- */
  useEffect(() => {
    api
      .get(`/courses/${courseId}/videos/${videoId}/`)
      .then((res) => {
        console.log("VIDEO URL:", res.data.video_url);
        setVideoUrl(res.data.video_url);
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
      });
  }, [courseId, videoId]);

  /* -----------------------------
     3️⃣ Setup HLS + PLYR
  ----------------------------- */
  useEffect(() => {
    if (!videoUrl || !videoRef.current) return;

    const video = videoRef.current;

    // cleanup old instances
    if (plyrRef.current) {
      plyrRef.current.destroy();
      plyrRef.current = null;
    }
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    let hls;

    if (Hls.isSupported()) {
      hls = new Hls({
        enableWorker: true,
        capLevelToPlayerSize: true,
      });

      hls.loadSource(videoUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        const qualities = hls.levels.map((l) => l.height);

        console.log("AVAILABLE QUALITIES:", qualities);

        // init plyr AFTER manifest
        const player = new Plyr(video, {
          controls: [
            "play",
            "progress",
            "current-time",
            "mute",
            "volume",
            "captions",
            "settings",
            "fullscreen",
          ],
          settings: ["quality", "captions"],
          captions: { active: true, update: true },
          quality: {
            default: qualities[qualities.length - 1],
            options: qualities,
            forced: true,
            onChange: (newQuality) => {
              const levelIndex = hls.levels.findIndex(
                (l) => l.height === newQuality
              );
              console.log("QUALITY CHANGED TO:", newQuality);
              hls.currentLevel = levelIndex;
            },
          },
        });

        plyrRef.current = player;
      });

      hlsRef.current = hls;
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Safari native HLS
      video.src = videoUrl;

      const player = new Plyr(video, {
        controls: [
          "play",
          "progress",
          "current-time",
          "mute",
          "volume",
          "captions",
          "fullscreen",
        ],
        captions: { active: true, update: true },
      });

      plyrRef.current = player;
    }

    return () => {
      if (plyrRef.current) {
        plyrRef.current.destroy();
        plyrRef.current = null;
      }
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [videoUrl]);

  /* -----------------------------
     4️⃣ Resume playback
  ----------------------------- */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => {
      if (!hasSeekedRef.current && lastPosition > 0) {
        console.log("RESUME TO:", lastPosition);
        video.currentTime = lastPosition;
        hasSeekedRef.current = true;
      }
    };

    video.addEventListener("play", onPlay);
    return () => video.removeEventListener("play", onPlay);
  }, [lastPosition]);

  /* -----------------------------
     5️⃣ Save progress
  ----------------------------- */
  const sendProgress = (force = false) => {
    const video = videoRef.current;
    if (!video) return;

    const currentTime = Math.floor(video.currentTime);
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
        <div className="aspect-video bg-black rounded-xl overflow-hidden">
          <video
            ref={videoRef}
            crossOrigin="anonymous"
            playsInline
            preload="metadata"
            onTimeUpdate={() => sendProgress(false)}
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
        </div>
      </div>
    </div>
  );
}
