"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  const sceneRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Scene screen par aaye to video form ke peeche se upar nikle + play ho
  // Scene bahar jaye to video wapas form ke peeche + pause ho
  useEffect(() => {
    const scene = sceneRef.current;
    const video = videoRef.current;
    if (!scene) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          scene.classList.add("is-visible");
          video?.play().catch(() => {
            // Browser autoplay block kar sakta hai
          });
        } else {
          scene.classList.remove("is-visible");
          video?.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(scene);

    return () => {
      observer.disconnect();
      video?.pause();
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !subject || !message) return;

    const body = `From: ${name} (${email})\n\n${message}`;

    window.location.href = `mailto:taufikali7867@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setStatus(
      "Your email app should open with your message ready to send. If it does not, email taufikali7867@gmail.com directly."
    );

    event.currentTarget.reset();
  };

  return (
    <div className="contact-form-scene" ref={sceneRef}>
      {/* Balloon video: form ke peeche se upar nikalta hai */}
      <div className="contact-animation is-floating" aria-hidden="true">
        <video
          ref={videoRef}
          src="/Animated-Video.mp4"
          muted
          loop
          playsInline
          preload="auto"
        />
        <span className="contact-swipe" />
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>
            <span>Name</span>
            <input autoComplete="name" name="name" required />
          </label>

          <label>
            <span>Email</span>
            <input autoComplete="email" name="email" required type="email" />
          </label>
        </div>

        <label>
          <span>Subject</span>
          <input name="subject" required />
        </label>

        <label>
          <span>Message</span>
          <textarea name="message" required rows={4} />
        </label>

        <button className="button button-lime form-submit" type="submit">
          Open email draft
          <ArrowUpRight aria-hidden="true" size={16} />
        </button>

        <p className="form-status" aria-live="polite">
          {status}
        </p>
      </form>
    </div>
  );
}