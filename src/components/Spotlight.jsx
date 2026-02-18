import React, { useState, useEffect, useRef } from "react";
import "./spotlight.scss";
import { shortcut } from "../utils/detectOS.js";

const APPS = [
  { key: "github", label: "GitHub Projects", icon: "/doc-icons/github.svg" },
  { key: "note", label: "Notes", icon: "/doc-icons/note.svg" },
  { key: "resume", label: "Resume", icon: "/doc-icons/pdf.svg" },
  { key: "spotify", label: "Spotify", icon: "/doc-icons/spotify.svg" },
  { key: "mail", label: "Mail", icon: "/doc-icons/mail.svg" },
  { key: "cli", label: "Terminal", icon: "/doc-icons/cli.svg" },
  { key: "settings", label: "System Settings", icon: "/doc-icons/settings.svg" },
];

const Spotlight = ({ setSpotlightOpen, openWindow, setActiveWindow }) => {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const filteredApps = APPS.filter((app) =>
    app.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSpotlightOpen(false);
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, filteredApps.length - 1));
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
        return;
      }
      if (e.key === "Enter" && filteredApps[selectedIndex]) {
        e.preventDefault();
        openWindow(filteredApps[selectedIndex].key);
        setActiveWindow(filteredApps[selectedIndex].key);
        setSpotlightOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [filteredApps, selectedIndex, openWindow, setActiveWindow, setSpotlightOpen]);

  const handleAppClick = (app) => {
    openWindow(app.key);
    setActiveWindow(app.key);
    setSpotlightOpen(false);
  };

  return (
    <div className="spotlight-overlay" onClick={() => setSpotlightOpen(false)}>
      <div
        className="spotlight-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="spotlight-search">
          <svg
            className="spotlight-icon"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="spotlight-input"
          />
          <span className="spotlight-shortcut">{shortcut("k")}</span>
        </div>
        <div className="spotlight-results">
          <div className="spotlight-section-title">Applications</div>
          {filteredApps.length === 0 ? (
            <div className="spotlight-empty">No results</div>
          ) : (
            filteredApps.map((app, i) => (
              <div
                key={app.key}
                className={`spotlight-item ${i === selectedIndex ? "selected" : ""}`}
                onMouseEnter={() => setSelectedIndex(i)}
                onClick={() => handleAppClick(app)}
              >
                <img src={app.icon} alt="" className="spotlight-item-icon" />
                <span>{app.label}</span>
              </div>
            ))
          )}
        </div>
        <div className="spotlight-footer">
          <span>Press {shortcut("k")} to open</span>
        </div>
      </div>
    </div>
  );
};

export default Spotlight;
