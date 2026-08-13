"use client";

import { useEffect, useRef, useState } from "react";

export default function ProfileMedia() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) {
      video.pause();
      return;
    }

    video.play().catch(() => setIsPlaying(false));
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => setIsPlaying(false));
    } else {
      video.pause();
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        className="profile-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/profile-workstation-poster.jpg"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        aria-label="Animated portrait of Paul working at a modern workstation"
      >
        <source
          src="/images/Man_seated_at_modern_workstation_202608121727.mp4"
          type="video/mp4"
        />
      </video>
      <button
        className="media-toggle"
        type="button"
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pause profile animation" : "Play profile animation"}
      >
        <span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span>
      </button>
    </>
  );
}
