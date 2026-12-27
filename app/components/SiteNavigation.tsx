"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { BrandLogo } from "./BrandLogo";

const links = [
  { label: "ABOUT", id: "about" },
  { label: "SKILLS", id: "skills" },
  { label: "EXPERIENCE", id: "journey" },
  { label: "WORK", id: "work" },
  { label: "CONTACT", id: "contact" },
];

export default function SiteNavigation() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = links
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const activeEntry = entries.find((entry) => entry.isIntersecting);
        if (activeEntry) setActiveSection(activeEntry.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const navigateTo = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setMenuOpen(false);

    const target = document.getElementById(id);
    if (!target) return;

    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    target.scrollIntoView({ behavior, block: "start" });

    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, "", `#${id}`);
    }
  };

  return (
    <header className="site-header">
      <a className="brand-link" href="#home" aria-label="Taufik Ali home">
        <BrandLogo />
      </a>

      <button
        className="mobile-nav-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={19} /> : <Menu size={19} />}
      </button>

      <nav
        id="primary-navigation"
        className={`main-nav${menuOpen ? " is-open" : ""}`}
        aria-label="Main navigation"
      >
        {links.map(({ label, id }) => (
          <a
            href={`#${id}`}
            key={id}
            className={activeSection === id ? "is-active" : undefined}
            aria-current={activeSection === id ? "location" : undefined}
            onClick={(event) => navigateTo(event, id)}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}