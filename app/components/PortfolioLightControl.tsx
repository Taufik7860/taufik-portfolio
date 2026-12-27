"use client";

import { Lightbulb } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

const BASE_CORD = 56; // cord ki normal length (px)
const MAX_PULL = 40; // maximum kheenchne ki limit (px)
const PULL_THRESHOLD = 20; // itna kheenchne par theme badlega

export default function PortfolioLightControl() {
  const [isLightMode, setIsLightMode] = useState(false);
  const [pull, setPull] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const startY = useRef<number | null>(null);
  const pullRef = useRef(0);

  // Theme ko html element par apply karo
  useEffect(() => {
    const root = document.documentElement;
    if (isLightMode) {
      root.setAttribute("data-portfolio-theme", "light");
    } else {
      root.removeAttribute("data-portfolio-theme");
    }
  }, [isLightMode]);

  const toggleTheme = () => {
    setIsLightMode((current) => !current);
    setHasInteracted(true);
  };

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    startY.current = event.clientY;
    pullRef.current = 0;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (startY.current === null) return;
    const delta = Math.max(0, Math.min(event.clientY - startY.current, MAX_PULL));
    pullRef.current = delta;
    setPull(delta);
  };

  const handlePointerUp = () => {
    if (startY.current === null) return;

    if (pullRef.current >= PULL_THRESHOLD) {
      toggleTheme();
    }

    startY.current = null;
    pullRef.current = 0;
    setPull(0);
    setIsDragging(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleTheme();
    }
  };

  return (
    <div className="pl-root">
      <button
        type="button"
        className={`pl-button ${isLightMode ? "is-on" : "is-off"} ${isDragging ? "is-pulling" : ""}`}
        aria-label={
          isLightMode
            ? "Switch to dark mode. Pull the cord or press Enter."
            : "Switch to light mode. Pull the cord or press Enter."
        }
        aria-pressed={isLightMode}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
      >
        <span className="pl-cord" aria-hidden="true" style={{ height: `${BASE_CORD + pull}px` }}>
          <span className="pl-handle" />
        </span>

        <span className="pl-bulb" aria-hidden="true">
          <Lightbulb />
        </span>

        <span className="pl-label">{isLightMode ? "LIGHT ON" : "LIGHT OFF"}</span>
      </button>

      <span className="pl-tooltip" aria-hidden="true">
        {isLightMode ? "Pull for dark mode" : "Pull for light mode"}
      </span>

      {!hasInteracted && (
        <span className="pl-hint" aria-hidden="true">
          <span className="pl-hint-arrow">↓</span>
          PULL CORD
        </span>
      )}
    </div>
  );
}