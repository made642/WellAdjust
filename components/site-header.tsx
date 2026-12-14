"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const links = [
  ["Home", "#home"],
  ["About Us", "#about"],
  ["Services", "#services"],
  ["Testimonials", "#testimonials"],
  ["Contact Us", "#contact"]
];

type SiteHeaderProps = {
  onBook: () => void;
};

export function SiteHeader({ onBook }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("welladjust-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = savedTheme ? savedTheme === "dark" : prefersDark;
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    const themeFrame = window.requestAnimationFrame(() => setDarkMode(isDark));
    return () => window.cancelAnimationFrame(themeFrame);
  }, []);

  function toggleTheme() {
    const nextIsDark = !darkMode;
    setDarkMode(nextIsDark);
    document.documentElement.dataset.theme = nextIsDark ? "dark" : "light";
    window.localStorage.setItem("welladjust-theme", nextIsDark ? "dark" : "light");
  }

  return (
    <header className="site-header">
      <div className="header-inner section-wrap">
        <a className="brand" href="#home" aria-label="WellAdjust home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">
            <strong>Well Adjust Athletic Recovery and Wellness Clinic</strong>
            <small>NATURAL CARE · BALANCED LIVING</small>
          </span>
        </a>

        <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <button
            className="mobile-book-link"
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onBook();
            }}
          >
            Book Appointment <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </nav>

        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
            title={`Switch to ${darkMode ? "light" : "dark"} mode`}
          >
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="btn btn-primary header-book" type="button" onClick={onBook}>
            Book Appointment <ArrowUpRight size={15} aria-hidden="true" />
          </button>
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
