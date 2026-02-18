import React, { useState, useRef } from "react";
import { Rnd } from "react-rnd";
import "./window.scss";

const MacWindow = ({
  children,
  width = "40vw",
  height = "40vh",
  windowName,
  setWindowsState,
  onClose,
  isMinimized,
  onMinimize,
  activeWindow,
  onFocus,
}) => {
  const [size, setSize] = useState({ width, height });
  const [position, setPosition] = useState({ x: 300, y: 200 });
  const [isMaximized, setIsMaximized] = useState(false);
  const savedState = useRef({ size: { width, height }, position: { x: 300, y: 200 } });

  const handleMaximize = () => {
    if (isMaximized) {
      setSize(savedState.current.size);
      setPosition(savedState.current.position);
    } else {
      savedState.current = { size: { ...size }, position: { ...position } };
      setSize({ width: "95vw", height: "85vh" });
      setPosition({ x: Math.max(0, (window.innerWidth - window.innerWidth * 0.95) / 2), y: 24 });
    }
    setIsMaximized(!isMaximized);
  };

  const handleClose = () => {
    if (onClose) onClose();
    else setWindowsState((state) => ({ ...state, [windowName]: false }));
  };

  const handleMinimize = () => {
    onMinimize?.();
  };

  if (isMinimized) return null;

  return (
    <Rnd
      size={size}
      position={position}
      onDragStop={(e, d) => setPosition({ x: d.x, y: d.y })}
      onResizeStop={(e, direction, ref, delta, pos) => {
        setSize({ width: ref.offsetWidth, height: ref.offsetHeight });
        setPosition(pos);
      }}
      minWidth={280}
      minHeight={200}
      bounds="parent"
      enableResizing={!isMaximized}
      disableDragging={false}
      style={{ zIndex: activeWindow === windowName ? 1000 : 100 }}
      onMouseDown={onFocus}
    >
      <div className="window">
        <div className="nav">
          <div className="dots">
            <div onClick={handleClose} className="dot red" title="Close" />
            <div onClick={handleMinimize} className="dot yellow" title="Minimize" />
            <div onClick={handleMaximize} className="dot green" title="Maximize" />
          </div>

          <div className="title">
            <p>
              {{
                github: "GitHub Projects",
                note: "Notes",
                resume: "Resume",
                spotify: "Spotify",
                cli: "Terminal — zsh",
                mail: "New Message",
                settings: "System Settings",
              }[windowName] || windowName}
            </p>
          </div>
        </div>
        <div className="main-content">{children}</div>
      </div>
    </Rnd>
  );
};

export default MacWindow;
