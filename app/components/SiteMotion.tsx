"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function SiteMotion() {
  useGSAP(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const loader = document.querySelector(".experience-loader");

    if (reduceMotion) {
      gsap.set([".experience-loader", ".reveal"], {
        clearProps: "all",
      });
      loader?.remove();
      return;
    }

    gsap.set(loader, { display: "grid", autoAlpha: 1 });
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    const updateScroll = () => ScrollTrigger.update();
    const runFrame = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", updateScroll);
    gsap.ticker.add(runFrame);
    gsap.ticker.lagSmoothing(0);

    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .to(".experience-loader", {
        autoAlpha: 0,
        duration: 0.38,
        delay: 0.2,
        onComplete: () => loader?.remove(),
      })
      .fromTo(
        ".hero-identity > *, .hero-domain > *",
        { y: 28, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.72, stagger: 0.08 },
        0.05,
      )
      .fromTo(
        ".hero-visual",
        { scale: 0.94, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 1.1 },
        0.1,
      );

    const roles = gsap.utils.toArray<HTMLElement>(".role-word");
    if (roles.length > 1) {
      gsap.set(roles, { autoAlpha: 0, y: 8 });
      gsap.set(roles[0], { autoAlpha: 1, y: 0 });
      const roleCycle = gsap.timeline({ repeat: -1, delay: 0.6 });

      roles.forEach((role, index) => {
        const nextRole = roles[(index + 1) % roles.length];
        roleCycle
          .to(role, { autoAlpha: 0, y: -8, duration: 0.25 }, "+=2")
          .set(nextRole, { y: 8 }, "<")
          .to(nextRole, { autoAlpha: 1, y: 0, duration: 0.3 });
      });
    }

    gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
      gsap.fromTo(
        element,
        { y: 28, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });

    gsap.fromTo(
      ".intro-content > *",
      { y: 24, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".intro-content",
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      },
    );

    gsap.fromTo(
      ".capability",
      { y: 18, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.65,
        stagger: 0.09,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".capability-grid",
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      },
    );

    gsap.fromTo(
      ".education-card",
      { y: 28, scale: 0.98, autoAlpha: 0 },
      {
        y: 0,
        scale: 1,
        autoAlpha: 1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".education-card",
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      },
    );

    return () => {
      gsap.ticker.remove(runFrame);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      lenis.destroy();
    };
  });

  return (
    <div className="experience-loader" aria-hidden="true">
      <span className="loader-name">TAUFIK ALI</span>
      <span className="loader-caption">INITIALIZING DIGITAL EXPERIENCE</span>
      <span className="loader-track"><i /></span>
    </div>
  );
}
