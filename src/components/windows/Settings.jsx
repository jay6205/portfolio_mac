import React from "react";
import MacWindow from "./MacWindow.jsx";
import "./settings.scss";

const Settings = ({
  windowName,
  setWindowsState,
  onClose,
  isMinimized,
  onMinimize,
  activeWindow,
  onFocus,
  theme,
  setTheme,
}) => {
  return (
    <MacWindow
      width="480px"
      height="420px"
      windowName={windowName}
      setWindowsState={setWindowsState}
      onClose={onClose}
      isMinimized={isMinimized}
      onMinimize={onMinimize}
      activeWindow={activeWindow}
      onFocus={onFocus}
    >
      <div className="settings-window">
        <aside className="settings-sidebar">
          <div className="settings-sidebar-item active">
            <div className="sidebar-icon">◇</div>
            <span>Appearance</span>
          </div>
          <div className="settings-sidebar-item settings-placeholder">
            <div className="sidebar-icon">◇</div>
            <span>Desktop & Dock</span>
          </div>
          <div className="settings-sidebar-item settings-placeholder">
            <div className="sidebar-icon">◇</div>
            <span>Displays</span>
          </div>
        </aside>
        <main className="settings-content">
          <h2 className="settings-title">Appearance</h2>
          <div className="settings-section">
            <label className="settings-label">Theme</label>
            <div className="settings-theme-options">
              <button
                className={`theme-option ${theme === "light" ? "selected" : ""}`}
                onClick={() => setTheme("light")}
              >
                <span className="theme-preview light" />
                <span>Light</span>
              </button>
              <button
                className={`theme-option ${theme === "dark" ? "selected" : ""}`}
                onClick={() => setTheme("dark")}
              >
                <span className="theme-preview dark" />
                <span>Dark</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </MacWindow>
  );
};

export default Settings;
