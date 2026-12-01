"use client";

import { useSyncExternalStore } from "react";
import { applyTheme, resolveInitialTheme, toggleTheme, type Theme } from "./theme";

// The document's data-theme attribute is the single source of truth; the
// inline no-FOUC script in layout.tsx sets it before first paint. A
// MutationObserver keeps the hook in sync with programmatic changes.
function subscribe(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerSnapshot(): Theme | null {
  return null;
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function handleClick() {
    applyTheme(toggleTheme(theme ?? resolveInitialTheme()));
  }

  const label =
    theme === null
      ? "Toggle color theme"
      : `Switch to ${theme === "dark" ? "light" : "dark"} mode`;

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={handleClick}
      aria-label={label}
      title={label}
    >
      {theme === "dark" ? "\u2600" : "\u263E"}
    </button>
  );
}
