"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import type { PointerEvent } from "react";

const NeuralScene = dynamic(() => import("./NeuralScene"), {
  ssr: false,
  loading: () => (
    <div className="webgl-fallback" aria-hidden="true">
      <span />
    </div>
  ),
});

export default function HeroVisual() {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    event.currentTarget.style.setProperty("--portrait-x", `${x * 10}px`);
    event.currentTarget.style.setProperty("--portrait-y", `${y * 8}px`);
  };

  const resetPointer = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--portrait-x", "0px");
    event.currentTarget.style.setProperty("--portrait-y", "0px");
  };

  return (
    <div
      className="hero-visual"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      {/* 1. Animated 3D Neural Network Background */}
      <div className="hero-neural-background" aria-hidden="true">
        <NeuralScene />
      </div>

      {/* 2. Ambient Purple and Cyan Lighting */}
      <div
        className="hero-portrait-glow"
        aria-hidden="true"
      />

      {/* 3. Professional Portrait */}
      <div className="hero-portrait-container">
        <Image
          src="/profile-new.png"
          alt="Taufik Ali, aspiring Data Scientist and AI/ML Engineer"
          width={1100}
          height={1400}
          priority
          sizes="(max-width: 768px) 90vw, (max-width: 1200px) 50vw, 600px"
          className="hero-portrait-image"
        />
      </div>
    </div>
  );
}