import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import ThemeToggle from "./index";
import { THEME_STORAGE_KEY, systemTheme, toggleTheme } from "./theme";

// Silence act() warnings; this file drives React's test environment manually
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

describe("theme helpers", () => {
  it("toggles dark to light and light to dark", () => {
    expect(toggleTheme("dark")).toBe("light");
    expect(toggleTheme("light")).toBe("dark");
  });

  it("defaults to light when matchMedia is unavailable", () => {
    expect(systemTheme()).toBe("light");
  });
});

describe("ThemeToggle", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.append(container);
    root = createRoot(container);
    document.documentElement.dataset.theme = "dark";
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    localStorage.clear();
  });

  it("writes data-theme and localStorage on click", () => {
    act(() => root.render(<ThemeToggle />));
    const button = container.querySelector("button");
    expect(button).toBeTruthy();

    act(() => {
      button!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });
});
