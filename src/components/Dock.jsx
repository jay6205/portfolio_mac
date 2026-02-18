import React from "react";
import "./dock.scss";

const Dock = ({
  windowsState,
  minimized,
  restoreWindow,
  openWindow,
  setActiveWindow,
}) => {
  const handleDockClick = (appKey, isExternalLink, externalUrl) => {
    if (isExternalLink) {
      window.open(externalUrl, "_blank");
      return;
    }
    if (windowsState[appKey] && minimized[appKey]) {
      restoreWindow(appKey);
    } else if (!windowsState[appKey]) {
      openWindow(appKey);
    } else {
      setActiveWindow(appKey);
    }
  };

  const hasIndicator = (appKey) => windowsState[appKey];

  return (
    <footer className="dock">
      <div
        onClick={() => handleDockClick("github", false)}
        className={`icon github ${hasIndicator("github") ? "has-window" : ""}`}
      >
        <img src="/doc-icons/github.svg" alt="GitHub" />
      </div>
      <div
        onClick={() => handleDockClick("note", false)}
        className={`icon note ${hasIndicator("note") ? "has-window" : ""}`}
      >
        <img src="/doc-icons/note.svg" alt="Note" />
      </div>
      <div
        onClick={() => handleDockClick("resume", false)}
        className={`icon pdf ${hasIndicator("resume") ? "has-window" : ""}`}
      >
        <img src="/doc-icons/pdf.svg" alt="Resume" />
      </div>
      <div
        onClick={() => handleDockClick(null, true, "https://calendar.google.com/")}
        className="icon calender"
      >
        <img src="/doc-icons/calender.svg" alt="Calendar" />
      </div>
      <div
        onClick={() => handleDockClick("spotify", false)}
        className={`icon spotify ${hasIndicator("spotify") ? "has-window" : ""}`}
      >
        <img src="/doc-icons/spotify.svg" alt="Spotify" />
      </div>
      <div
        onClick={() => handleDockClick("mail", false)}
        className={`icon mail ${hasIndicator("mail") ? "has-window" : ""}`}
      >
        <img src="/doc-icons/mail.svg" alt="Mail" />
      </div>
      <div
        onClick={() => handleDockClick(null, true, "https://www.linkedin.com/in/dhananjay-balekar-046a002b5/")}
        className="icon link"
      >
        <img src="/doc-icons/link.svg" alt="LinkedIn" />
      </div>
      <div
        onClick={() => handleDockClick("cli", false)}
        className={`icon cli ${hasIndicator("cli") ? "has-window" : ""}`}
      >
        <img src="/doc-icons/cli.svg" alt="Terminal" />
      </div>
      <div
        onClick={() => handleDockClick("settings", false)}
        className={`icon settings ${hasIndicator("settings") ? "has-window" : ""}`}
      >
        <img src="/doc-icons/settings.svg" alt="Settings" />
      </div>
    </footer>
  );
};

export default Dock;
