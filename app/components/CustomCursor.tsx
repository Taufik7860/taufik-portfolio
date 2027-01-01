"use client";

import { useEffect, useRef } from "react";

const HOT_SELECTOR =
  "a, button, [role='button'], input, textarea, select, .project-card, .certificate-card, .skill-group, .capability";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    if (!media.matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const root = document.documentElement;

    root.classList.add("has-aurora-cursor");

    let mouseX = -100;
    let mouseY = -100;

    let currentX = -100;
    let currentY = -100;

    let frame = 0;

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      cursor.style.opacity = "1";

      const target = e.target as Element | null;

      const isHot = target?.closest(HOT_SELECTOR);

      cursor.dataset.hot = isHot ? "true" : "false";
    };

    const onDown = () => {
      cursor.dataset.active = "true";
    };

    const onUp = () => {
      cursor.dataset.active = "false";
    };

    const onLeave = () => {
      cursor.style.opacity = "0";
    };

    const onEnter = () => {
      cursor.style.opacity = "1";
    };

    const animate = () => {
      currentX += (mouseX - currentX) * 0.22;
      currentY += (mouseY - currentY) * 0.22;

      cursor.style.transform =
        `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

      frame = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onMove, {
      passive: true,
    });

    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    root.addEventListener("mouseleave", onLeave);
    root.addEventListener("mouseenter", onEnter);

    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);

      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);

      root.removeEventListener("mouseleave", onLeave);
      root.removeEventListener("mouseenter", onEnter);

      root.classList.remove("has-aurora-cursor");
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="aurora-cursor"
      data-hot="false"
      data-active="false"
      aria-hidden="true"
    >
      <div className="aurora-glow" />

      <div className="aurora-diamond">
        <span />
      </div>

      <div className="aurora-hover-icon">↗</div>
    </div>
  );
}