"use client";

import { useEffect, useState } from "react";

export default function BrandIntro() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVisible(false);
      return;
    }

    document.body.style.overflow = "hidden";
    const fadeTimer = window.setTimeout(() => setLeaving(true), 2400);
    const hideTimer = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 3000);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`brand-intro${leaving ? " is-leaving" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 200 130" className="brand-intro-svg">
        <defs>
          <linearGradient id="bi-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#c4a4ff" />
            <stop offset="1" stopColor="#72e6df" />
          </linearGradient>
        </defs>

        {/* T: bar aur stem, dono ek hi group me */}
        <path className="bi-path bi-t" d="M28 30 H70 M49 30 V96" />

        {/* A */}
        <path className="bi-path bi-a" d="M96 96 L122 30 L148 96 M106 74 H138" />

        {/* Smile: T ke left se A ke right tak, dono letters ke neeche */}
        <path className="bi-path bi-smile" d="M30 110 Q 96 134 164 110" />
      </svg>
      <span className="brand-intro-name">TAUFIK ALI</span>
    </div>
  );
}