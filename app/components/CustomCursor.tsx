"use client";

import { useEffect, useRef } from "react";

const HOT_SELECTOR =
  "a, button, [role='button'], .project-card, .certificate-card, .cl-card, .gb-card, .skill-group, .am-card, .st-root, .capability";

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Sirf mouse wale desktop par custom cursor; touch devices par normal
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let frame = 0;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      ring.dataset.hot = target?.closest(HOT_SELECTOR) ? "true" : "false";
    };

    const onDown = () => {
      ring.dataset.active = "true";
    };

    const onUp = () => {
      ring.dataset.active = "false";
    };

    const onLeave = () => {
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    };

    const onEnter = () => {
      ring.style.opacity = "1";
      dot.style.opacity = "1";
    };

    // Ring thoda peeche se follow karti hai (smooth trail)
    const loop = () => {
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    root.addEventListener("mouseleave", onLeave);
    root.addEventListener("mouseenter", onEnter);
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.removeEventListener("mouseleave", onLeave);
      root.removeEventListener("mouseenter", onEnter);
      root.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cc-ring" aria-hidden="true" data-hot="false" data-active="false" />
      <div ref={dotRef} className="cc-dot" aria-hidden="true" />
    </>
  );
}