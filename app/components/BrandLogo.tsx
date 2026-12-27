"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

const wrap: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 12,
  textDecoration: "none",
  cursor: "pointer",
};

const markBox: CSSProperties = {
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: 46,
  height: 46,
  flex: "0 0 46px",
};

const textBox: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 5,
  lineHeight: 1,
};

const css = `
  .tl-ring { animation: tl-glow 3.2s ease-in-out infinite; }

  .tl-name {
    display: block;
    font-size: 12px;
    font-weight: 800;
    letter-spacing: .2em;
    line-height: 1;
    white-space: nowrap;
    background: linear-gradient(95deg, #f5f1ff 0%, #c4a4ff 60%, #72e6df 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    color: transparent;
  }

  .tl-sub {
    display: block;
    font-size: 8px;
    font-weight: 600;
    letter-spacing: .26em;
    line-height: 1;
    white-space: nowrap;
    color: #8f879b;
  }

  html[data-portfolio-theme="light"] .tl-name {
    background: linear-gradient(95deg, #17112a 0%, #6d4fd6 60%, #1aa6b8 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  html[data-portfolio-theme="light"] .tl-sub { color: #6a6280; }

  @keyframes tl-glow {
    0%, 100% { filter: drop-shadow(0 0 6px #9b7cff66); }
    50% { filter: drop-shadow(0 0 14px #72e6df77); }
  }

  @media (prefers-reduced-motion: reduce) {
    .tl-ring { animation: none !important; }
  }
`;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Bar: seedha T ka bar (m=0) se smile ka upar wala curve (m=1)
const barD = (m: number) =>
  `M12 ${lerp(16, 18, m).toFixed(2)} C16 ${lerp(16, 38, m).toFixed(2)} 32 ${lerp(16, 38, m).toFixed(2)} 36 ${lerp(16, 18, m).toFixed(2)}`;

// Stem: T ka stem (s=0 se neeche jaata hai) aur smile ke bottom (y=33) tak
const stemD = (s: number) => `M24 16 C24 16 24 16 24 ${lerp(16, 33, s).toFixed(2)}`;

type Frame = { fade: number; stem: number; morph: number; eyes: number };

const START: Frame = { fade: 0, stem: 0, morph: 0, eyes: 0 };
const END: Frame = { fade: 1, stem: 1, morph: 1, eyes: 1 };

export function BrandLogo() {
  const [frame, setFrame] = useState<Frame>(START);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setFrame(END);
      return;
    }

    const begin = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = (now - begin) / 1000;
      setFrame({
        // Step 1: poora T fade-in (0s - 0.7s)
        fade: clamp(t / 0.7),
        // Step 1b: stem neeche chalta hai (0.6s - 1.4s)
        stem: ease(clamp((t - 0.6) / 0.8)),
        // Step 2: bar dono kinaron se jhukkar smile banata hai (1.5s - 2.6s)
        morph: ease(clamp((t - 1.5) / 1.1)),
        // Step 3: eyes pop (2.6s - 3.0s)
        eyes: clamp((t - 2.6) / 0.4),
      });
      if (t < 3.2) raf = requestAnimationFrame(tick);
      else setFrame(END);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [runId]);

  const { fade, stem, morph, eyes } = frame;

  return (
    <span
      style={wrap}
      onMouseEnter={() => setRunId((id) => id + 1)}
      title="TAUFIK ALI"
    >
      <style>{css}</style>

      <span style={markBox} aria-hidden="true">
        <svg viewBox="0 0 48 48" width="46" height="46" focusable="false" style={{ overflow: "visible" }}>
          <defs>
            <linearGradient id="tl-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="48" y2="48">
              <stop offset="0" stopColor="#c4a4ff" />
              <stop offset="1" stopColor="#72e6df" />
            </linearGradient>
            <radialGradient id="tl-bg" cx="35%" cy="28%" r="80%">
              <stop offset="0" stopColor="#2b1f47" />
              <stop offset="1" stopColor="#0a0712" />
            </radialGradient>
          </defs>

          <g className="tl-ring">
            <circle cx="24" cy="24" r="23" fill="url(#tl-bg)" stroke="url(#tl-grad)" strokeWidth="1.4" />
          </g>

          {/* T ka bar -> smile ka upar wala curve */}
          <path
            d={barD(morph)}
            fill="none"
            stroke="url(#tl-grad)"
            strokeWidth="3.4"
            strokeLinecap="round"
            style={{ opacity: fade }}
          />

          {/* T ka stem -> smile ke bottom point me simat kar gayab */}
          <path
            d={stemD(stem)}
            fill="none"
            stroke="url(#tl-grad)"
            strokeWidth="3.4"
            strokeLinecap="round"
            style={{ opacity: fade * (1 - morph) }}
          />

          {/* Eyes: smile ke upar, pop hoti hain */}
          <circle cx="17" cy="20" r={2.4 * eyes} fill="#ffffff" style={{ opacity: eyes }} />
          <circle cx="31" cy="20" r={2.4 * eyes} fill="#ffffff" style={{ opacity: eyes }} />
        </svg>
      </span>

      <span style={textBox}>
        <span className="tl-name">TAUFIK ALI</span>
        <span className="tl-sub">DATA · AI · ML</span>
      </span>
    </span>
  );
}