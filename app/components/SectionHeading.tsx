"use client";

import { useEffect, useRef } from "react";

type SectionHeadingProps = {
  number: string;
  title: string;
  subtitle?: string;
  className?: string;
};

const STROKE_PATH = "M4 20 C 110 14, 240 13, 340 17 C 360 19, 370 24, 374 26";
const DRAW_DURATION = 1800; // ms

const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

export default function SectionHeading({
  number,
  title,
  subtitle,
  className = "",
}: SectionHeadingProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const path = pathRef.current;
    const tip = tipRef.current;
    if (!svg || !path || !tip) return;

    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;

    let frame = 0;

    // progress 0 se 1 tak line aur tip ko aage badhata hai
    const draw = (progress: number) => {
      path.style.strokeDashoffset = `${length * (1 - progress)}`;
      const p = path.getPointAtLength(length * progress);
      tip.setAttribute("cx", p.x.toFixed(2));
      tip.setAttribute("cy", p.y.toFixed(2));
      tip.style.opacity = progress > 0 && progress < 1 ? "1" : "0";
    };

    // Line ko chhupa kar rakho, reset karo
    const reset = () => {
      cancelAnimationFrame(frame);
      draw(0);
    };

    // Animation chalao (0 se 1 tak)
    const play = () => {
      cancelAnimationFrame(frame);
      const start = performance.now();
      const run = (now: number) => {
        const t = Math.min(1, (now - start) / DRAW_DURATION);
        draw(easeInOut(t));
        if (t < 1) {
          frame = requestAnimationFrame(run);
        } else {
          tip.style.opacity = "0";
        }
      };
      frame = requestAnimationFrame(run);
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      draw(1);
      return;
    }

    reset();

    // Har baar screen par aane par play, bahar jaane par reset
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play();
        } else {
          reset();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(svg);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className={`sh-root ${className}`}>
      <div className="sh-title-row">
        <span className="sh-number" aria-hidden="true">
          {number}
        </span>
        <div className="sh-title-wrap">
          <h2 className="sh-title">{title}</h2>
          <svg
            ref={svgRef}
            viewBox="0 0 380 40"
            aria-hidden="true"
            focusable="false"
            style={{
              display: "block",
              width: "min(100%, 360px)",
              height: "auto",
              marginTop: 8,
              overflow: "visible",
            }}
          >
            <path
              ref={pathRef}
              d={STROKE_PATH}
              fill="none"
              strokeLinecap="round"
              stroke="var(--sh-accent, #72e6df)"
              strokeWidth={2.6}
            />
            <circle
              ref={tipRef}
              r={3}
              cx={4}
              cy={20}
              fill="var(--sh-dot, #72e6df)"
              style={{ opacity: 0, filter: "drop-shadow(0 0 4px var(--sh-dot, #72e6df))" }}
            />
          </svg>
        </div>
      </div>
      {subtitle && <p className="sh-subtitle">{subtitle}</p>}
    </header>
  );
}