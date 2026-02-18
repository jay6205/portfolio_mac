export const isMacOS = () => {
  if (typeof navigator === "undefined") return false;
  if (navigator.userAgentData?.platform === "macOS") return true;
  return /Mac|iPod|iPhone|iPad/.test(navigator.userAgent);
};

export const modifierKey = () => (isMacOS() ? "⌘" : "Ctrl");
export const shortcut = (key) => (isMacOS() ? `⌘${key.toUpperCase()}` : `Ctrl+${key.toUpperCase()}`);
