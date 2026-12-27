"use client";

import { useEffect, useRef } from "react";

export default function AnimatedReel() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const loadAndPlay = () => {
      video.src = "/Animated-Video.mp4";
      video.load();
      void video.play().catch((error) => {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        console.warn("Animated reel playback is unavailable:", error);
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        loadAndPlay();
        observer.disconnect();
      },
      { rootMargin: "320px" },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      className="animated-reel"
      muted
      loop
      playsInline
      preload="none"
      poster="/profile-new.png"
      aria-label="Animated portrait of Taufik Ali"
    />
  );
}
