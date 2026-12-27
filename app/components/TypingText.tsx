"use client";

import { useEffect, useState } from "react";

type TypingTextProps = {
  text: string;
  speed?: number;
  startDelay?: number;
  className?: string;
};

export default function TypingText({
  text,
  speed = 45,
  startDelay = 400,
  className = "",
}: TypingTextProps) {
  const [shown, setShown] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(text);
      setDone(true);
      return;
    }

    let i = 0;
    let interval: number | undefined;

    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        i += 1;
        setShown(text.slice(0, i));
        if (i >= text.length) {
          window.clearInterval(interval);
          setDone(true);
        }
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(start);
      if (interval) window.clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  return (
    <span className={`typing-text ${className}`} aria-label={text}>
      <span className="tt-shown" aria-hidden="true">{shown}</span>
      <span className={`tt-cursor${done ? " is-done" : ""}`} aria-hidden="true">_</span>
    </span>
  );
}