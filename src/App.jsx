import { useState, useCallback, useEffect } from "react";
import "./app.scss";
import Dock from "./components/Dock.jsx";
import Nav from "./components/Nav.jsx";
import Spotlight from "./components/Spotlight.jsx";
import Github from "./components/windows/Github.jsx";
import Note from "./components/windows/Note.jsx";
import Resume from "./components/windows/Resume.jsx";
import Spotify from "./components/windows/Spotify.jsx";
import Cli from "./components/windows/Cli.jsx";
import Mail from "./components/windows/Mail.jsx";
import Settings from "./components/windows/Settings.jsx";

const INITIAL_WINDOWS = {
  github: false,
  note: false,
  resume: false,
  spotify: false,
  cli: false,
  mail: false,
  settings: false,
};

const INITIAL_MINIMIZED = {
  github: false,
  note: false,
  resume: false,
  spotify: false,
  cli: false,
  mail: false,
  settings: false,
};

function App() {
  const [windowsState, setWindowsState] = useState(INITIAL_WINDOWS);
  const [minimized, setMinimized] = useState(INITIAL_MINIMIZED);
  const [activeWindow, setActiveWindow] = useState(null);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("mac-portfolio-theme") || "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("mac-portfolio-theme", theme);
    } catch {}
  }, [theme]);

  const openWindow = useCallback((name) => {
    setWindowsState((s) => ({ ...s, [name]: true }));
    setMinimized((m) => ({ ...m, [name]: false }));
    setActiveWindow(name);
  }, []);

  const closeWindow = useCallback((name) => {
    setWindowsState((s) => ({ ...s, [name]: false }));
    setMinimized((m) => ({ ...m, [name]: false }));
    setActiveWindow((a) => (a === name ? null : a));
  }, []);

  const minimizeWindow = useCallback((name) => {
    setMinimized((m) => ({ ...m, [name]: true }));
  }, []);

  const restoreWindow = useCallback((name) => {
    setMinimized((m) => ({ ...m, [name]: false }));
    setActiveWindow(name);
  }, []);

  const isOpen = (name) => windowsState[name];
  const isMinimized = (name) => minimized[name];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpotlightOpen((open) => !open);
      }
      if (e.metaKey && e.code === "Space") {
        e.preventDefault();
        setSpotlightOpen((open) => !open);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "w") {
        e.preventDefault();
        if (activeWindow) closeWindow(activeWindow);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeWindow, closeWindow]);

  const windowProps = (name) => ({
    windowName: name,
    setWindowsState,
    onClose: () => closeWindow(name),
    isMinimized: isMinimized(name),
    onMinimize: () => minimizeWindow(name),
    activeWindow,
    onFocus: () => setActiveWindow(name),
  });

  return (
    <main className={`theme-${theme}`}>
      <Nav
        spotlightOpen={spotlightOpen}
        setSpotlightOpen={setSpotlightOpen}
        windowsState={windowsState}
        setWindowsState={setWindowsState}
        minimized={minimized}
        restoreWindow={restoreWindow}
        minimizeWindow={minimizeWindow}
        openWindow={openWindow}
        activeWindow={activeWindow}
      />
      <Dock
        windowsState={windowsState}
        minimized={minimized}
        restoreWindow={restoreWindow}
        openWindow={openWindow}
        setActiveWindow={setActiveWindow}
      />
      {spotlightOpen && (
        <Spotlight
          setSpotlightOpen={setSpotlightOpen}
          openWindow={openWindow}
          setActiveWindow={setActiveWindow}
        />
      )}
      {isOpen("github") && <Github {...windowProps("github")} />}
      {isOpen("note") && <Note {...windowProps("note")} />}
      {isOpen("resume") && <Resume {...windowProps("resume")} />}
      {isOpen("spotify") && <Spotify {...windowProps("spotify")} />}
      {isOpen("cli") && <Cli {...windowProps("cli")} />}
      {isOpen("mail") && <Mail {...windowProps("mail")} />}
      {isOpen("settings") && (
        <Settings {...windowProps("settings")} theme={theme} setTheme={setTheme} />
      )}
    </main>
  );
}

export default App;
