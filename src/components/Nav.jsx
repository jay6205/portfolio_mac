import React, { useState, useEffect, useRef } from "react";
import "./nav.scss";
import DateTime from "./DateTime.jsx";
import { shortcut } from "../utils/detectOS.js";

const Nav = ({
  spotlightOpen,
  setSpotlightOpen,
  windowsState,
  setWindowsState,
  minimized,
  restoreWindow,
  minimizeWindow,
  openWindow,
  activeWindow,
}) => {
  const [activeMenu, setActiveMenu] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const toggleMenu = (menu) => {
    setActiveMenu((m) => (m === menu ? null : menu));
  };

  const handleFileNew = () => {
    setSpotlightOpen(true);
    setActiveMenu(null);
  };

  const handleFileClose = () => {
    if (activeWindow) {
      setWindowsState((s) => ({ ...s, [activeWindow]: false }));
      setActiveMenu(null);
    }
  };


  return (
    <nav ref={navRef}>
      <div className="left">
        <div className="apple-icon">
          <img src="/navbar-icons/apple.svg" alt="Apple" />
        </div>
        <div className="nav-item">
          <p>Dhananjay Balekar</p>
        </div>
        <div
          className={`nav-item nav-menu-trigger ${activeMenu === "file" ? "active" : ""}`}
          onClick={() => toggleMenu("file")}
        >
          <p>File</p>
        </div>
        <div
          className={`nav-item nav-menu-trigger ${activeMenu === "window" ? "active" : ""}`}
          onClick={() => toggleMenu("window")}
        >
          <p>Window</p>
        </div>
        <div
          className={`nav-item nav-menu-trigger ${activeMenu === "terminal" ? "active" : ""}`}
          onClick={() => toggleMenu("terminal")}
        >
          <p>Terminal</p>
        </div>
      </div>

      {activeMenu === "file" && (
        <div className="nav-dropdown file-dropdown">
          <div className="nav-dropdown-item" onClick={handleFileNew}>
            <span>New Window</span>
            <span className="shortcut">{shortcut("n")}</span>
          </div>
          <div className="nav-dropdown-item" onClick={() => setSpotlightOpen(true)}>
            <span>Open...</span>
            <span className="shortcut">{shortcut("o")}</span>
          </div>
          <div className="nav-dropdown-divider" />
          <div
            className={`nav-dropdown-item ${!activeWindow ? "disabled" : ""}`}
            onClick={handleFileClose}
          >
            <span>Close Window</span>
            <span className="shortcut">{shortcut("w")}</span>
          </div>
        </div>
      )}
      {activeMenu === "window" && (
        <div className="nav-dropdown window-dropdown">
          <div
            className={`nav-dropdown-item ${!activeWindow ? "disabled" : ""}`}
            onClick={() => activeWindow && restoreWindow(activeWindow)}
          >
            <span>Bring All to Front</span>
          </div>
          <div className="nav-dropdown-divider" />
          <div
            className={`nav-dropdown-item ${!activeWindow ? "disabled" : ""}`}
            onClick={() => {
              if (activeWindow) minimizeWindow(activeWindow);
              setActiveMenu(null);
            }}
          >
            <span>Minimize</span>
            <span className="shortcut">{shortcut("m")}</span>
          </div>
        </div>
      )}
      {activeMenu === "terminal" && (
        <div className="nav-dropdown terminal-dropdown">
          <div className="nav-dropdown-item" onClick={() => { openWindow("cli"); setActiveMenu(null); }}>
            <span>New Window</span>
            <span className="shortcut">{shortcut("n")}</span>
          </div>
          <div className="nav-dropdown-item" onClick={() => { openWindow("cli"); setActiveMenu(null); }}>
            <span>New Tab</span>
            <span className="shortcut">{shortcut("t")}</span>
          </div>
        </div>
      )}

      <div className="right">
        <div
          className="nav-item nav-spotlight-trigger"
          onClick={() => setSpotlightOpen(true)}
          title={`Spotlight (${shortcut("k")})`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>
        <div className="wifi-icon">
          <img src="/navbar-icons/wifi.svg" alt="Wi-Fi" />
        </div>
        <div className="nav-item">
          <DateTime />
        </div>
      </div>
    </nav>
  );
};

export default Nav;
