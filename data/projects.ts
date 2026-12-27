import type { Project } from "@/types";

export const projects: Project[] = [
  {
    number: "01",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "Agents-for-Good",
    description:
      "A multi-agent AI system built to take on meaningful challenges across healthcare, education, and sustainability.",
    details: "Modular agent workflows · Intelligent decision support",
    stack: ["Python", "AI"],
    visual: "agents",
    repositoryUrl: "https://github.com/Taufik7860/Agents-for-good",
    demoUrl: "https://agents-for-good-studypath.onrender.com",
  },
  {
    number: "02",
    category: "INTERNET OF THINGS",
    title: "FingerTrack",
    description:
      "A biometric attendance system that pairs an ESP32 with an optical fingerprint sensor and sends timestamped records to the cloud.",
    details: "Fingerprint sensor · Live attendance records",
    stack: ["ESP32", "Firebase", "HTML"],
    visual: "finger",
    repositoryUrl: "https://github.com/Taufik7860/FingerTrack",
    demoUrl: "https://fingerprintdoorlock-b7eb8.web.app",
  },
  {
    number: "03",
    category: "SMART ENVIRONMENTS",
    title: "ClimateSense",
    description:
      "An interactive smart-office dashboard for environmental monitoring, with simulated cooling and energy-optimization strategies.",
    details: "Sensor insights · Smarter energy decisions",
    stack: ["JavaScript", "IoT"],
    visual: "climate",
    repositoryUrl: "https://github.com/Taufik7860/Hack-Arena-Amigos-",
    demoUrl: "https://climate-sense-iot.web.app",
  },
];
